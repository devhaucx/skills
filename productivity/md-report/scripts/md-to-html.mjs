#!/usr/bin/env node
/**
 * md-to-html.mjs — Zero-dependency Markdown -> standalone HTML report generator
 * with optional Cloudflare Quick Tunnel sharing (loopback single-file server only).
 * Requires Node.js 18+.
 */

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn, execFileSync } from 'node:child_process';

function usage() {
  console.log(`Usage: node md-to-html.mjs <input.md> [options]

Options:
  -o, --out <file.html>  Output HTML path (default: <input>.html)
  --title <text>         Override report title
  --no-toc               Disable sticky table of contents
  --share                Serve ONLY this HTML on 127.0.0.1 and open a Cloudflare Quick Tunnel
  -h, --help             Show this help`);
}

function parseArgs(argv) {
  const opts = { input: '', out: '', title: '', toc: true, share: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') { usage(); process.exit(0); }
    else if (a === '-o' || a === '--out') { opts.out = argv[++i] || ''; }
    else if (a === '--title') { opts.title = argv[++i] || ''; }
    else if (a === '--no-toc') { opts.toc = false; }
    else if (a === '--share') { opts.share = true; }
    else if (!a.startsWith('-') && !opts.input) { opts.input = a; }
    else { console.error(`Unknown argument: ${a}`); usage(); process.exit(1); }
  }
  return opts;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeUrl(url) {
  const trimmed = String(url).trim();
  if (/^(javascript|vbscript|data):/i.test(trimmed)) return '#';
  return escapeHtml(trimmed);
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';
}

function parseFrontmatter(src) {
  const match = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { meta: {}, body: src };
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
    if (key) meta[key] = val;
  }
  return { meta, body: src.slice(match[0].length) };
}

function renderInline(raw) {
  const codes = [];
  let text = String(raw).replace(/`([^`]+)`/g, (_, code) => {
    const id = `\x00C${codes.length}\x00`;
    codes.push(`<code>${escapeHtml(code)}</code>`);
    return id;
  });

  text = escapeHtml(text);

  // Images: ![alt](url)
  text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g, (_, alt, url) => {
    const safe = sanitizeUrl(url.replaceAll('&amp;', '&'));
    return `<img src="${safe}" alt="${alt}" loading="lazy" />`;
  });

  // Links: [label](url)
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g, (_, label, url) => {
    const safe = sanitizeUrl(url.replaceAll('&amp;', '&'));
    const ext = /^https?:\/\//i.test(safe) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${safe}"${ext}>${label}</a>`;
  });

  // Bold, italic, strikethrough
  text = text.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
  text = text.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
  text = text.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
  text = text.replace(/(^|[^_])_([^_\n]+)_(?!_)/g, '$1<em>$2</em>');

  // Restore inline code
  text = text.replace(/\x00C(\d+)\x00/g, (_, idx) => codes[Number(idx)]);
  return text;
}

function splitTableRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  return s.split(/(?<!\\)\|/).map((c) => c.trim().replaceAll('\\|', '|'));
}

function isTableSeparator(line) {
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function parseMarkdown(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  const toc = [];
  const slugCounts = new Map();
  let i = 0;

  function uniqueSlug(text) {
    const base = slugify(text);
    const count = slugCounts.get(base) || 0;
    slugCounts.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  }

  while (i < lines.length) {
    const line = lines[i];

    // Blank line
    if (!line.trim()) { i++; continue; }

    // Fenced code block
    const fenceMatch = line.match(/^(`{3,}|~{3,})(.*)$/);
    if (fenceMatch) {
      const fence = fenceMatch[1];
      const lang = fenceMatch[2].trim();
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith(fence)) {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      const label = lang ? `<span class="code-lang">${escapeHtml(lang)}</span>` : '';
      html.push(
        `<div class="code-wrap">${label}<button class="copy-btn" type="button" onclick="copyCode(this)">Copy</button>` +
        `<pre><code>${escapeHtml(buf.join('\n'))}</code></pre></div>`
      );
      continue;
    }

    // Heading
    const hMatch = line.match(/^(#{1,4})\s+(.+?)\s*#*$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const rawText = hMatch[2].replace(/[*_`~]/g, '');
      const id = uniqueSlug(rawText);
      if (level >= 1 && level <= 3) toc.push({ level, text: rawText, id });
      html.push(`<h${level} id="${id}">${renderInline(hMatch[2])}</h${level}>`);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)) {
      html.push('<hr />');
      i++;
      continue;
    }

    // Table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      const aligns = splitTableRow(lines[i + 1]).map((c) => {
        if (c.startsWith(':') && c.endsWith(':')) return 'center';
        if (c.endsWith(':')) return 'right';
        return 'left';
      });
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const thead = headers
        .map((h, col) => `<th style="text-align:${aligns[col] || 'left'}" data-col="${col}" onclick="sortTable(this)">${renderInline(h)}<span class="sort-ind"></span></th>`)
        .join('');
      const tbody = rows
        .map((r) => `<tr>${headers.map((_, col) => `<td style="text-align:${aligns[col] || 'left'}">${renderInline(r[col] ?? '')}</td>`).join('')}</tr>`)
        .join('');
      html.push(`<div class="table-wrap"><table class="data-table"><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`);
      continue;
    }

    // Blockquote / GitHub Callout
    if (/^\s*>\s?/.test(line)) {
      const qLines = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        qLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      const callout = qLines[0].match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
      if (callout) {
        const kind = callout[1].toLowerCase();
        const rest = [callout[2], ...qLines.slice(1)].filter(Boolean).join('\n');
        html.push(`<aside class="callout callout-${kind}"><div class="callout-title">${escapeHtml(callout[1].toUpperCase())}</div><div class="callout-body">${parseMarkdown(rest).html}</div></aside>`);
      } else {
        html.push(`<blockquote>${parseMarkdown(qLines.join('\n')).html}</blockquote>`);
      }
      continue;
    }

    // List (unordered / ordered / checklist)
    if (/^\s*(?:[-*+]|\d+\.)\s+/.test(line)) {
      const isOrdered = /^\s*\d+\.\s+/.test(line);
      const tag = isOrdered ? 'ol' : 'ul';
      const items = [];
      while (i < lines.length && /^\s*(?:[-*+]|\d+\.)\s+/.test(lines[i])) {
        let itemText = lines[i].replace(/^\s*(?:[-*+]|\d+\.)\s+/, '');
        const task = itemText.match(/^\[( |x|X)\]\s+(.*)$/);
        if (task) {
          const checked = task[1].toLowerCase() === 'x';
          items.push(`<li class="task"><input type="checkbox" disabled ${checked ? 'checked' : ''} /> <span>${renderInline(task[2])}</span></li>`);
        } else {
          items.push(`<li>${renderInline(itemText)}</li>`);
        }
        i++;
      }
      html.push(`<${tag}>${items.join('')}</${tag}>`);
      continue;
    }

    // Paragraph
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^#{1,4}\s+/.test(lines[i]) &&
      !/^(`{3,}|~{3,})/.test(lines[i]) &&
      !/^\s*>\s?/.test(lines[i]) &&
      !/^\s*(?:[-*+]|\d+\.)\s+/.test(lines[i]) &&
      !/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      pLines.push(lines[i]);
      i++;
    }
    html.push(`<p>${pLines.map((l) => renderInline(l)).join('<br />')}</p>`);
  }

  return { html: html.join('\n'), toc };
}

function buildHtml({ title, subtitle, date, author, bodyHtml, toc, showToc }) {
  const tocItems = toc
    .filter((t) => t.level <= 3)
    .map((t) => `<a class="toc-l${t.level}" href="#${t.id}">${escapeHtml(t.text)}</a>`)
    .join('\n');
  const hasToc = showToc && toc.length >= 2;
  const metaParts = [date, author].filter(Boolean).map((m) => `<span>${escapeHtml(m)}</span>`).join('<span class="dot">·</span>');

  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)}</title>
<style>
  :root {
    --bg: #fafaf9;
    --surface: #ffffff;
    --ink: #1c1917;
    --muted: #57534e;
    --line: #e7e5e4;
    --accent: #0f766e;
    --accent-soft: #f0fdfa;
    --code-bg: #f5f5f4;
    --warn: #b45309; --warn-bg: #fffbeb;
    --err: #b91c1c; --err-bg: #fef2f2;
    --info: #0369a1; --info-bg: #f0f9ff;
  }
  [data-theme="dark"] {
    --bg: #141413;
    --surface: #1c1c1a;
    --ink: #f5f5f4;
    --muted: #a8a29e;
    --line: #2e2e2b;
    --accent: #2dd4bf;
    --accent-soft: #0f2926;
    --code-bg: #22221f;
    --warn: #fbbf24; --warn-bg: #29200d;
    --err: #f87171; --err-bg: #2c1515;
    --info: #38bdf8; --info-bg: #0f2230;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
    font-size: 15px;
    line-height: 1.65;
    color: var(--ink);
    background: var(--bg);
  }
  .topbar {
    position: sticky; top: 0; z-index: 10;
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 10px 20px;
    background: var(--surface);
    border-bottom: 1px solid var(--line);
  }
  .topbar-title { font-weight: 600; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .topbar-actions { display: flex; gap: 8px; }
  .btn {
    border: 1px solid var(--line); background: var(--surface); color: var(--ink);
    padding: 5px 10px; border-radius: 6px; font-size: 12px; cursor: pointer;
  }
  .btn:hover { border-color: var(--accent); color: var(--accent); }
  .layout {
    max-width: ${hasToc ? '1180px' : '860px'};
    margin: 0 auto;
    padding: 28px 20px 64px;
    display: grid;
    grid-template-columns: ${hasToc ? '220px minmax(0, 1fr)' : 'minmax(0, 1fr)'};
    gap: 32px;
  }
  .toc {
    position: sticky; top: 64px; align-self: start;
    max-height: calc(100vh - 88px); overflow-y: auto;
    padding-right: 12px; border-right: 1px solid var(--line);
    font-size: 13px;
  }
  .toc-label { font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }
  .toc a { display: block; padding: 3px 0; color: var(--muted); text-decoration: none; line-height: 1.4; }
  .toc a:hover { color: var(--accent); }
  .toc .toc-l2 { padding-left: 10px; }
  .toc .toc-l3 { padding-left: 20px; font-size: 12px; }
  article {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 32px 36px;
    min-width: 0;
  }
  .report-header { border-bottom: 1px solid var(--line); padding-bottom: 16px; margin-bottom: 24px; }
  .report-header h1 { margin: 0 0 6px; font-size: 28px; line-height: 1.25; }
  .subtitle { color: var(--muted); margin: 0 0 8px; font-size: 15px; }
  .meta { color: var(--muted); font-size: 13px; display: flex; gap: 8px; flex-wrap: wrap; }
  h1 { font-size: 24px; margin: 28px 0 12px; }
  h2 { font-size: 20px; margin: 28px 0 10px; padding-bottom: 6px; border-bottom: 1px solid var(--line); }
  h3 { font-size: 16px; margin: 22px 0 8px; }
  h4 { font-size: 14px; margin: 16px 0 6px; color: var(--muted); }
  p { margin: 0 0 14px; }
  a { color: var(--accent); text-decoration-thickness: 1px; text-underline-offset: 2px; }
  hr { border: 0; border-top: 1px solid var(--line); margin: 24px 0; }
  ul, ol { margin: 0 0 14px; padding-left: 22px; }
  li { margin: 4px 0; }
  li.task { list-style: none; margin-left: -18px; }
  img { max-width: 100%; height: auto; border-radius: 6px; border: 1px solid var(--line); }
  code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.9em; background: var(--code-bg); padding: 1px 5px; border-radius: 4px; }
  .code-wrap { position: relative; margin: 14px 0; }
  .code-wrap pre { margin: 0; padding: 14px 16px; background: var(--code-bg); border: 1px solid var(--line); border-radius: 8px; overflow-x: auto; font-size: 13px; line-height: 1.5; }
  .code-wrap pre code { background: none; padding: 0; }
  .code-lang { position: absolute; top: 6px; left: 12px; font-size: 11px; color: var(--muted); text-transform: uppercase; }
  .code-lang ~ pre { padding-top: 26px; }
  .copy-btn { position: absolute; top: 6px; right: 8px; font-size: 11px; padding: 3px 8px; border: 1px solid var(--line); border-radius: 5px; background: var(--surface); color: var(--muted); cursor: pointer; }
  .copy-btn:hover { color: var(--accent); border-color: var(--accent); }
  .table-wrap { overflow-x: auto; margin: 16px 0; border: 1px solid var(--line); border-radius: 8px; }
  table.data-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  .data-table th, .data-table td { padding: 9px 12px; border-bottom: 1px solid var(--line); vertical-align: top; }
  .data-table thead th { background: var(--code-bg); font-weight: 600; cursor: pointer; user-select: none; white-space: nowrap; }
  .data-table thead th:hover { color: var(--accent); }
  .data-table tbody tr:last-child td { border-bottom: 0; }
  .data-table tbody tr:hover td { background: var(--accent-soft); }
  .sort-ind { margin-left: 4px; color: var(--muted); font-size: 10px; }
  blockquote { margin: 14px 0; padding: 10px 16px; border-left: 3px solid var(--accent); background: var(--accent-soft); border-radius: 0 6px 6px 0; color: var(--ink); }
  blockquote p:last-child { margin-bottom: 0; }
  .callout { margin: 16px 0; padding: 12px 16px; border-radius: 8px; border-left: 4px solid var(--accent); background: var(--accent-soft); }
  .callout-title { font-size: 12px; font-weight: 700; letter-spacing: 0.04em; margin-bottom: 4px; }
  .callout-note, .callout-important { border-color: var(--info); background: var(--info-bg); }
  .callout-note .callout-title, .callout-important .callout-title { color: var(--info); }
  .callout-warning { border-color: var(--warn); background: var(--warn-bg); }
  .callout-warning .callout-title { color: var(--warn); }
  .callout-caution { border-color: var(--err); background: var(--err-bg); }
  .callout-caution .callout-title { color: var(--err); }
  .callout-body p:last-child { margin-bottom: 0; }
  footer { margin-top: 28px; padding-top: 12px; border-top: 1px solid var(--line); font-size: 12px; color: var(--muted); }
  @media (max-width: 860px) {
    .layout { grid-template-columns: minmax(0, 1fr); padding: 16px 12px 48px; }
    .toc { position: static; border-right: 0; border-bottom: 1px solid var(--line); padding: 0 0 12px; max-height: none; }
    article { padding: 20px 18px; }
  }
  @media print {
    .topbar, .toc, .copy-btn { display: none !important; }
    body { background: #fff; color: #000; }
    .layout { display: block; max-width: none; padding: 0; }
    article { border: 0; padding: 0; }
    .table-wrap { overflow: visible; border-color: #ccc; }
  }
</style>
</head>
<body>
<header class="topbar">
  <div class="topbar-title">${escapeHtml(title)}</div>
  <div class="topbar-actions">
    <button class="btn" type="button" onclick="toggleTheme()">Theme</button>
    <button class="btn" type="button" onclick="window.print()">Print / PDF</button>
  </div>
</header>
<div class="layout">
  ${hasToc ? `<nav class="toc" aria-label="Table of contents"><div class="toc-label">Mục lục</div>${tocItems}</nav>` : ''}
  <article>
    <div class="report-header">
      <h1>${escapeHtml(title)}</h1>
      ${subtitle ? `<p class="subtitle">${escapeHtml(subtitle)}</p>` : ''}
      ${metaParts ? `<div class="meta">${metaParts}</div>` : ''}
    </div>
    ${bodyHtml}
    <footer>Generated locally from Markdown</footer>
  </article>
</div>
<script>
  (function() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  })();
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
  }
  function copyCode(btn) {
    const code = btn.parentElement.querySelector('pre code')?.textContent || '';
    navigator.clipboard?.writeText(code).then(() => {
      const old = btn.textContent; btn.textContent = 'Copied';
      setTimeout(() => { btn.textContent = old; }, 1200);
    });
  }
  function sortTable(th) {
    const table = th.closest('table');
    const col = Number(th.dataset.col);
    const dir = th.dataset.dir === 'asc' ? 'desc' : 'asc';
    table.querySelectorAll('thead th').forEach((h) => { h.dataset.dir = ''; const s = h.querySelector('.sort-ind'); if (s) s.textContent = ''; });
    th.dataset.dir = dir;
    const ind = th.querySelector('.sort-ind'); if (ind) ind.textContent = dir === 'asc' ? '▲' : '▼';
    const tbody = table.tBodies[0];
    const rows = Array.from(tbody.rows);
    rows.sort((a, b) => {
      const av = (a.cells[col]?.textContent || '').trim();
      const bv = (b.cells[col]?.textContent || '').trim();
      const an = Number(av.replace(/[^0-9.-]/g, ''));
      const bn = Number(bv.replace(/[^0-9.-]/g, ''));
      const bothNum = av !== '' && bv !== '' && Number.isFinite(an) && Number.isFinite(bn) && /^[-+]?[\\d.,%$₫€£]+$/.test(av) && /^[-+]?[\\d.,%$₫€£]+$/.test(bv);
      const cmp = bothNum ? an - bn : av.localeCompare(bv, undefined, { numeric: true, sensitivity: 'base' });
      return dir === 'asc' ? cmp : -cmp;
    });
    rows.forEach((r) => tbody.appendChild(r));
  }
</script>
</body>
</html>
`;
}

function hasCloudflared() {
  try {
    execFileSync('cloudflared', ['--version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function startTunnel(htmlContent, outPath) {
  if (!hasCloudflared()) {
    console.error('[!] cloudflared is not installed. HTML saved locally at:', outPath);
    console.error('    Install cloudflared first (e.g. official Cloudflare package or brew install cloudflared), then re-run with --share.');
    process.exit(2);
  }

  const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/index.html' || req.url?.startsWith('/?')) {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(htmlContent);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  });

  server.listen(0, '127.0.0.1', () => {
    const addr = server.address();
    const localUrl = `http://127.0.0.1:${addr.port}`;
    console.log(`[local] Serving ONLY ${outPath} at ${localUrl}`);
    console.log('[!] Warning: Cloudflare Quick Tunnel URLs are PUBLIC to anyone with the link (no password).');

    const cf = spawn('cloudflared', ['tunnel', '--url', localUrl, '--no-autoupdate'], {
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    let found = false;
    const onData = (chunk) => {
      const text = chunk.toString();
      const match = text.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/i);
      if (match && !found) {
        found = true;
        console.log(`\n[PUBLIC URL] ${match[0]}`);
        console.log(`[PID]        ${process.pid} (cloudflared PID: ${cf.pid})`);
        console.log(`[STOP]       kill ${process.pid}\n`);
      }
    };
    cf.stdout.on('data', onData);
    cf.stderr.on('data', onData);
    cf.on('exit', (code) => {
      console.log(`[cloudflared] exited with code ${code}`);
      server.close();
      process.exit(code || 0);
    });

    const shutdown = () => {
      cf.kill('SIGTERM');
      server.close();
      process.exit(0);
    };
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  });
}

const opts = parseArgs(process.argv.slice(2));
if (!opts.input) { usage(); process.exit(1); }

const inputPath = path.resolve(opts.input);
if (!fs.existsSync(inputPath)) {
  console.error(`[!] Input file not found: ${inputPath}`);
  process.exit(1);
}

const rawMd = fs.readFileSync(inputPath, 'utf8');
const { meta, body } = parseFrontmatter(rawMd);
const { html: bodyHtml, toc } = parseMarkdown(body);
const title = opts.title || meta.title || toc[0]?.text || path.basename(inputPath, path.extname(inputPath));
const outPath = opts.out
  ? path.resolve(opts.out)
  : path.join(path.dirname(inputPath), `${path.basename(inputPath, path.extname(inputPath))}.html`);

const fullHtml = buildHtml({
  title,
  subtitle: meta.subtitle || '',
  date: meta.date || new Date().toISOString().slice(0, 10),
  author: meta.author || '',
  bodyHtml,
  toc,
  showToc: opts.toc,
});

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, fullHtml, 'utf8');
console.log(`[ok] Wrote ${outPath} (${Buffer.byteLength(fullHtml, 'utf8')} bytes)`);

if (opts.share) {
  startTunnel(fullHtml, outPath);
}

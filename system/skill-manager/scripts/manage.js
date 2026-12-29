#!/usr/bin/env node
/**
 * skill-manager CLI helper
 * Usage:
 *   node manage.js pack-run [flow=dev-setup] [--target <dir>]
 *   node manage.js pack-rm <id>
 *   node manage.js keep-sync
 *   node manage.js keep-rm <id>
 *   node manage.js list
 *   node manage.js link
 *   node manage.js clean-cache
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const PACKS_PATH = path.join(ROOT, 'packs.json');
const SOURCES_PATH = path.join(ROOT, 'sources.json');

function loadJson(p) {
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function saveJson(p, data) {
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function runGit(args, cwd = ROOT, quiet = false) {
  return execFileSync('git', args, {
    cwd,
    stdio: quiet ? 'pipe' : 'inherit',
    encoding: 'utf8',
  });
}

function gitOut(args, cwd = ROOT) {
  try {
    return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

function findSkillDirs(dir, base = '') {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!item.isDirectory() || item.name === '.git' || item.name === 'node_modules') continue;
    const resPath = path.join(dir, item.name);
    const relPath = base ? path.join(base, item.name) : item.name;
    if (fs.existsSync(path.join(resPath, 'SKILL.md'))) results.push(relPath);
    results = results.concat(findSkillDirs(resPath, relPath));
  }
  return results;
}

function copyClean(src, dest) {
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const sPath = path.join(src, entry.name);
    const dPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyClean(sPath, dPath);
    } else {
      fs.copyFileSync(sPath, dPath);
    }
  }
}

function resolveTargetDir(args) {
  const idx = args.indexOf('--target');
  if (idx !== -1 && args[idx + 1]) return args[idx + 1];
  if (fs.existsSync(path.join(process.cwd(), '.agents/skills'))) return '.agents/skills';
  return '.claude/skills';
}

const action = process.argv[2];
const args = process.argv.slice(3);

if (action === 'pack-run') {
  const packs = loadJson(PACKS_PATH);
  if (!packs) {
    console.error('[!] packs.json not found');
    process.exit(1);
  }

  const flowName = args.find((a) => !a.startsWith('--')) || 'dev-setup';
  const flowItems = packs.flows?.[flowName];
  if (!flowItems) {
    console.error(`[!] Flow not found: ${flowName}. Available: ${Object.keys(packs.flows || {}).join(', ')}`);
    process.exit(1);
  }

  const cacheDir = packs.cache_dir || '/tmp/skill-cache';
  fs.mkdirSync(cacheDir, { recursive: true });
  const projectSkillsDir = resolveTargetDir(args);
  console.log(`[pack-run] flow=${flowName} -> ${projectSkillsDir}`);

  for (const flow of flowItems) {
    const srcKey = flow.source;
    const meta = packs.sources?.[srcKey];
    if (!meta) {
      console.warn(`[!] Source metadata not found: ${srcKey}`);
      continue;
    }

    const branch = meta.branch || 'main';
    const commitPin = (meta.commit || '').trim();
    let sourceDir;

    if (meta.local_path && fs.existsSync(meta.local_path)) {
      sourceDir = meta.local_path;
      console.log(`> ${srcKey} — local (${sourceDir})`);
    } else {
      sourceDir = path.join(cacheDir, srcKey);
      if (!fs.existsSync(sourceDir)) {
        console.log(`[*] Cloning ${meta.remote}...`);
        runGit(['clone', '--depth', '1', '--branch', branch, meta.remote, sourceDir]);
      } else {
        runGit(['-C', sourceDir, 'fetch', '--depth', '1', 'origin', branch], ROOT, true);
        runGit(['-C', sourceDir, 'reset', '--hard', 'FETCH_HEAD'], ROOT, true);
      }

      if (commitPin) {
        runGit(['-C', sourceDir, 'fetch', '--depth', '1', 'origin', commitPin], ROOT, true);
        runGit(['-C', sourceDir, 'checkout', '--detach', 'FETCH_HEAD'], ROOT, true);
      }

      const sha = gitOut(['-C', sourceDir, 'rev-parse', '--short', 'HEAD']);
      const date = gitOut(['-C', sourceDir, 'log', '-1', '--format=%cd', '--date=short']);
      console.log(`> ${srcKey} — ${sha} (${date})${commitPin ? ' [pinned]' : ' [latest]'}`);
    }

    const subRoot = path.join(sourceDir, meta.skills_root || 'skills');
    const skillsRoot = fs.existsSync(subRoot) ? subRoot : sourceDir;
    const available = findSkillDirs(skillsRoot);
    const selected = flow.skills.includes('*') ? available : flow.skills;

    for (const skillRel of selected) {
      const srcSkill = path.join(skillsRoot, skillRel);
      if (!fs.existsSync(path.join(srcSkill, 'SKILL.md'))) {
        console.warn(`[!] SKILL.md not found: ${srcSkill}`);
        continue;
      }
      const skillName = path.basename(skillRel);
      const destSkill = path.join(process.cwd(), projectSkillsDir, srcKey, skillName);
      copyClean(srcSkill, destSkill);
      console.log(`  + ${srcKey}/${skillName} -> ${projectSkillsDir}/${srcKey}/${skillName}`);
    }
  }

  // Ensure Vietnamese output rule exists when running dev-setup
  if (flowName === 'dev-setup') {
    const langRule = [
      '## Ngôn ngữ',
      '- Luôn trả lời và xuất mọi tài liệu (kể cả khi dùng skill/nguồn tiếng Anh) bằng **tiếng Việt** ngắn gọn, tự nhiên.',
      '- Giữ nguyên tiếng Anh cho code, lệnh CLI, đường dẫn, tên API/biến, log lỗi và thuật ngữ kỹ thuật chuyên ngành.',
    ].join('\n');
    const agentsPath = path.join(process.cwd(), 'AGENTS.md');
    const claudePath = path.join(process.cwd(), 'CLAUDE.md');
    const hasRule =
      (fs.existsSync(agentsPath) && fs.readFileSync(agentsPath, 'utf8').includes('## Ngôn ngữ')) ||
      (fs.existsSync(claudePath) && fs.readFileSync(claudePath, 'utf8').includes('## Ngôn ngữ'));

    if (!hasRule) {
      if (fs.existsSync(agentsPath)) {
        fs.appendFileSync(agentsPath, `\n\n${langRule}\n`, 'utf8');
        console.log('  + appended language rule to AGENTS.md');
      } else {
        fs.writeFileSync(agentsPath, `${langRule}\n`, 'utf8');
        console.log('  + created AGENTS.md with language rule');
      }
    } else {
      console.log('  - language rule already present in AGENTS.md / CLAUDE.md');
    }
  }

  console.log('[pack-run] Done.');
} else if (action === 'pack-rm') {
  const id = args[0];
  if (!id) {
    console.error('Usage: node manage.js pack-rm <id>');
    process.exit(1);
  }
  const packs = loadJson(PACKS_PATH);
  if (!packs?.sources?.[id]) {
    console.error(`[!] Source not found in packs.json: ${id}`);
    process.exit(1);
  }
  delete packs.sources[id];
  for (const flowName of Object.keys(packs.flows || {})) {
    packs.flows[flowName] = packs.flows[flowName].filter((f) => f.source !== id);
  }
  saveJson(PACKS_PATH, packs);
  console.log(`[pack-rm] Removed ${id} from packs.json.`);
} else if (action === 'keep-sync') {
  const apply = args.includes('--apply');
  const data = loadJson(SOURCES_PATH);
  const entries = Object.entries(data?.sources || {});
  if (entries.length === 0) {
    console.log('[keep-sync] No sources registered in sources.json.');
    process.exit(0);
  }
  const today = new Date().toISOString().split('T')[0];
  let updatedCount = 0;
  for (const [id, meta] of entries) {
    const branch = meta.branch || 'main';
    const localPath = meta.local_path || meta.path || '';
    let remoteHead = '';
    let diffSummary = '';

    if (localPath && fs.existsSync(localPath)) {
      runGit(['-C', localPath, 'fetch', '--depth', '20', 'origin', branch], ROOT, true);
      remoteHead = gitOut(['-C', localPath, 'rev-parse', 'FETCH_HEAD']);
      if (meta.last_commit && meta.last_commit !== remoteHead) {
        diffSummary = gitOut(['-C', localPath, 'log', '--oneline', `${meta.last_commit}..FETCH_HEAD`]);
      }
    } else if (meta.remote) {
      const out = gitOut(['ls-remote', meta.remote, `refs/heads/${branch}`]);
      remoteHead = out.split(/\s+/)[0] || '';
    } else {
      console.warn(`[!] Missing remote/local_path for ${id}`);
      continue;
    }

    if (!remoteHead) {
      console.warn(`[!] Could not resolve remote HEAD for ${id}`);
      continue;
    }

    const lastCommit = meta.last_commit || '';
    if (lastCommit !== remoteHead) {
      updatedCount++;
      console.log(`[+] Update: ${id} (${(lastCommit || 'none').slice(0, 7)} -> ${remoteHead.slice(0, 7)}) | skills: ${(meta.skills || []).join(', ')}`);
      if (diffSummary) console.log(diffSummary.split('\n').slice(0, 10).map((l) => `    ${l}`).join('\n'));
      if (apply) data.sources[id].last_commit = remoteHead;
    } else {
      console.log(`[-] Up-to-date: ${id} (${remoteHead.slice(0, 7)})`);
    }
    if (apply) data.sources[id].last_checked = today;
  }
  if (apply) saveJson(SOURCES_PATH, data);
  console.log(`[keep-sync] Done. ${updatedCount} source(s) have updates.${!apply && updatedCount > 0 ? ' (Re-run with --apply after reviewing)' : ''}`);
} else if (action === 'keep-rm') {
  const id = args[0];
  if (!id) {
    console.error('Usage: node manage.js keep-rm <id>');
    process.exit(1);
  }
  const data = loadJson(SOURCES_PATH);
  if (!data?.sources?.[id]) {
    console.error(`[!] Source not found in sources.json: ${id}`);
    process.exit(1);
  }
  delete data.sources[id];
  saveJson(SOURCES_PATH, data);
  console.log(`[keep-rm] Removed ${id} from sources.json.`);
} else if (action === 'list') {
  const packs = loadJson(PACKS_PATH);
  const sources = loadJson(SOURCES_PATH);
  console.log('=== PACKS (packs.json) ===');
  for (const [id, m] of Object.entries(packs?.sources || {})) {
    console.log(`- ${id} [${(m.domains || []).join(', ')}]${m.commit ? ` @${m.commit.slice(0, 7)}` : ''}: ${m.note || m.remote}`);
  }
  console.log('Flows:', Object.keys(packs?.flows || {}).join(', ') || '(none)');
  console.log('\n=== KEEP (sources.json) ===');
  const keepList = Object.entries(sources?.sources || {});
  if (keepList.length === 0) console.log('(empty)');
  for (const [id, m] of keepList) {
    console.log(`- ${id}: ${m.note || m.remote || m.local_path}`);
  }
} else if (action === 'link') {
  const os = require('os');
  const skillsRepo = path.resolve(ROOT, '..', '..');
  const targetDirs = [
    path.join(os.homedir(), '.claude', 'skills'),
    path.join(os.homedir(), '.agents', 'skills'),
    path.join(os.homedir(), '.gemini', 'antigravity-cli', 'skills'),
  ];
  const discovered = findSkillDirs(skillsRepo).filter((rel) => {
    const parts = rel.split(path.sep);
    return !parts.includes('templates') && !parts.includes('scripts');
  });

  // Deduplicate by basename (keep first match)
  const skillMap = new Map();
  for (const rel of discovered) {
    const abs = path.join(skillsRepo, rel);
    const name = path.basename(rel);
    if (!skillMap.has(name)) skillMap.set(name, abs);
  }

  for (const dir of targetDirs) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`[link] Target: ${dir}`);

    // Remove broken symlinks pointing into skillsRepo
    for (const entry of fs.readdirSync(dir)) {
      const full = path.join(dir, entry);
      let stat;
      try {
        stat = fs.lstatSync(full);
      } catch {
        continue;
      }
      if (!stat.isSymbolicLink()) continue;
      const target = fs.readlinkSync(full);
      const resolved = path.resolve(dir, target);
      if (resolved.startsWith(skillsRepo + path.sep) && !fs.existsSync(full)) {
        fs.unlinkSync(full);
        console.log(`  - removed broken symlink: ${entry} -> ${target}`);
      }
    }

    // Create or update symlinks
    for (const [name, abs] of skillMap.entries()) {
      const dest = path.join(dir, name);
      let exists = false;
      try {
        const st = fs.lstatSync(dest);
        if (st.isSymbolicLink()) {
          const cur = path.resolve(dir, fs.readlinkSync(dest));
          if (cur === abs) {
            exists = true;
          } else {
            fs.unlinkSync(dest);
          }
        } else {
          console.warn(`  [!] Skipping ${name}: non-symlink already exists at ${dest}`);
          continue;
        }
      } catch {
        // does not exist
      }
      if (!exists) {
        fs.symlinkSync(abs, dest);
        console.log(`  + linked: ${name} -> ${abs}`);
      }
    }
  }
  console.log(`[link] Done. ${skillMap.size} skill(s) synced.`);

  const globalRulesSrc = path.join(skillsRepo, 'system', 'GLOBAL-RULES.md');
  if (fs.existsSync(globalRulesSrc)) {
    const ruleTargets = [
      path.join(os.homedir(), '.claude', 'CLAUDE.md'),
      path.join(os.homedir(), '.agents', 'AGENTS.md'),
      path.join(os.homedir(), '.gemini', 'config', 'AGENTS.md'),
    ];
    for (const dest of ruleTargets) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      let linked = false;
      try {
        const st = fs.lstatSync(dest);
        if (st.isSymbolicLink()) {
          const cur = path.resolve(path.dirname(dest), fs.readlinkSync(dest));
          if (cur === globalRulesSrc) {
            linked = true;
          } else {
            fs.unlinkSync(dest);
          }
        } else {
          console.warn(`  [!] Skipping rule ${dest}: non-symlink already exists`);
          continue;
        }
      } catch {
        // does not exist
      }
      if (!linked) {
        fs.symlinkSync(globalRulesSrc, dest);
        console.log(`  + linked rule: ${dest} -> ${globalRulesSrc}`);
      }
    }
    console.log('[link] Global rules synced.');
  }
} else if (action === 'clean-cache') {
  const packs = loadJson(PACKS_PATH);
  const cacheDir = packs?.cache_dir || '/tmp/skill-cache';
  fs.rmSync(cacheDir, { recursive: true, force: true });
  console.log(`[clean-cache] Removed ${cacheDir}`);
} else {
  console.log('Usage: node manage.js [pack-run [flow] [--target <dir>]|pack-rm <id>|keep-sync|keep-rm <id>|link|list|clean-cache]');
}

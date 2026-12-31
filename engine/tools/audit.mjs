// Unified Anti-Mass-Production & Quality Audit for Alix2D What-If Kit (Node 20+, zero deps).
// Usage: node engine/tools/audit.mjs <projectDir> [--channel <name>] [--registry <dir>] [--json]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { lintScript } from './script_lint.mjs';
import { checkUniqueness, readProjectConfig, resolveChannelName } from './channel_registry.mjs';
import { resolveChannelProfile, channelScopeIssues } from './channel_profiles.mjs';

export function runAudit(projectDir, opts = {}) {
  const P = path.resolve(projectDir);
  const cfg = readProjectConfig(P);
  const channel = resolveChannelName(P, opts.channel || null);
  const profile = resolveChannelProfile(channel);

  // 1. Script specificity lint (strict: sources.md required for PASS)
  const lint = lintScript(P, {
    channel,
    registryDir: opts.registryDir,
    strict: true,
  });

  // 2. Cross-video uniqueness check
  const uniq = checkUniqueness(P, {
    channel,
    registryDir: opts.registryDir,
    lookback: opts.lookback ?? 8,
  });

  // 3. Variation knobs & QC report check
  const extraIssues = [];
  let plannedEra = cfg.era || null;
  const variationPath = path.join(P, 'out', 'plan_variation.json');
  if (!plannedEra && fs.existsSync(variationPath)) {
    try { plannedEra = JSON.parse(fs.readFileSync(variationPath, 'utf8')).era || null; } catch {}
  }
  if (channel && !profile) {
    extraIssues.push({
      severity: 'WARN',
      code: 'CHANNEL_PROFILE_UNKNOWN',
      detail: `No profile in engine/channels.json for "${channel}". Use one of the six locked channel names.`,
    });
  }
  extraIssues.push(...channelScopeIssues(profile, { era: plannedEra, structure: cfg.structure || null }));
  const varPath = path.join(P, 'out', 'plan_variation.json');
  const hasVariation = fs.existsSync(varPath);
  if (!hasVariation) {
    extraIssues.push({
      severity: 'WARN',
      code: 'NO_VARIATION_LOG',
      detail: 'out/plan_variation.json not found — run "node kit.mjs plan <dir>" so variation knobs are seeded and logged.',
    });
  }

  let qcStatus = 'NOT_RUN';
  const qcPath = path.join(P, 'out', 'qc_report.json');
  if (fs.existsSync(qcPath)) {
    try {
      const qc = JSON.parse(fs.readFileSync(qcPath, 'utf8'));
      qcStatus = qc.summary?.status || 'UNKNOWN';
      if ((qc.summary?.errors || 0) > 0) {
        extraIssues.push({
          severity: 'ERROR',
          code: 'QC_ERRORS',
          detail: `out/qc_report.json reports ${qc.summary.errors} visual/audio error(s). Fix and re-run "node kit.mjs qc <dir>".`,
        });
      } else if ((qc.summary?.warnings || 0) > 0) {
        extraIssues.push({
          severity: 'WARN',
          code: 'QC_WARNINGS',
          detail: `out/qc_report.json has ${qc.summary.warnings} warning(s).`,
        });
      }
    } catch {}
  } else {
    extraIssues.push({
      severity: 'WARN',
      code: 'QC_NOT_RUN',
      detail: 'No out/qc_report.json found yet. Run "node kit.mjs qc <dir>" before final delivery.',
    });
  }

  const allIssues = [
    ...lint.issues.map(i => ({ ...i, section: 'script' })),
    ...uniq.issues.map(i => ({ ...i, section: 'uniqueness' })),
    ...extraIssues.map(i => ({ ...i, section: 'checklist' })),
  ];
  const errors = allIssues.filter(i => i.severity === 'ERROR');
  const warns = allIssues.filter(i => i.severity === 'WARN');
  const status = errors.length > 0 ? 'FAIL' : (warns.length > 0 ? 'WARN' : 'PASS');

  const report = {
    status,
    projectDir: P,
    project: path.basename(P),
    channel: channel || null,
    title: cfg.title || path.basename(P),
    summary: {
      status,
      errors: errors.length,
      warnings: warns.length,
      scriptStatus: lint.status,
      uniquenessStatus: uniq.status,
      qcStatus,
      comparedVideos: uniq.comparedCount,
    },
    script: lint.metrics,
    uniqueness: {
      comparedCount: uniq.comparedCount,
      overlaps: uniq.overlaps,
      openingShots: uniq.fingerprint.openingShots,
      musicTrack: uniq.fingerprint.musicTrack,
      introVariant: uniq.fingerprint.introVariant,
      grade: uniq.fingerprint.grade,
    },
    issues: allIssues,
  };

  const lines = [
    `=== Alix2D Anti-Mass-Production Audit: ${report.project} ===`,
    `Overall: ${status} (errors=${errors.length}, warnings=${warns.length})`,
    `Channel: ${channel || '(none)'} | Compared prior videos: ${uniq.comparedCount} | QC: ${qcStatus}`,
    `Script:  ${lint.status} — ${lint.metrics.words} words, ${lint.metrics.specificsPer150} specifics/150w, ${lint.metrics.cliches} clichés, ${lint.metrics.sourceEntries} sources, ${lint.metrics.recycledSentences} recycled lines`,
    `Unique:  ${uniq.status} — grade=${uniq.fingerprint.grade}, intro=${uniq.fingerprint.introVariant}, music=${uniq.fingerprint.musicTrack}`,
  ];
  if (allIssues.length === 0) {
    lines.push('All checks passed.');
  } else {
    lines.push('');
    for (const i of allIssues) {
      lines.push(`[${i.severity}] (${i.section}) ${i.code}: ${i.detail}`);
    }
  }
  const text = lines.join('\n') + '\n';

  fs.mkdirSync(path.join(P, 'out'), { recursive: true });
  fs.writeFileSync(path.join(P, 'out', 'audit_report.json'), JSON.stringify(report, null, 2) + '\n');
  fs.writeFileSync(path.join(P, 'out', 'audit_report.txt'), text);
  return { report, text };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const target = args[0];
  if (!target) {
    console.error('Usage: node engine/tools/audit.mjs <projectDir> [--channel <name>] [--registry <dir>] [--json]');
    process.exit(1);
  }
  const opt = (k, d = null) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
  const { report, text } = runAudit(target, {
    channel: opt('channel'),
    registryDir: opt('registry'),
  });
  if (args.includes('--json')) console.log(JSON.stringify(report, null, 2));
  else process.stdout.write(text);
  process.exit(report.status === 'FAIL' ? 1 : 0);
}

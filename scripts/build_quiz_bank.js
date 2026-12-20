#!/usr/bin/env node
// Build data/quiz_bank.js from data/manifest.js and data/lessons/bai_01..38.js
// Zero external dependencies. Run: node scripts/build_quiz_bank.js

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'data', 'manifest.js');
const LESSONS_DIR = path.join(ROOT, 'data', 'lessons');
const OUT_PATH = path.join(ROOT, 'data', 'quiz_bank.js');

const DIAGRAM_RE = /sơ đồ/i;
const CLINICAL_RE = /lâm sàng|đại thể|x-quang|ct-scan|khám phụ khoa/i;

function loadWindowScript(filePath, key) {
  const code = fs.readFileSync(filePath, 'utf8');
  const fn = new Function('window', code);
  const w = {};
  fn(w);
  return w[key];
}

function stripTags(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanPhrase(str) {
  return stripTags(str)
    .replace(/^[\s:;,.\-–—•·]+/, '')
    .replace(/[\s:;,.\-–—•·]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractStrongTerms(html) {
  const terms = [];
  const seen = new Set();
  const re = /<strong>([\s\S]*?)<\/strong>/gi;
  let m;
  while ((m = re.exec(String(html || ''))) !== null) {
    const cleaned = cleanPhrase(m[1]);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      terms.push(cleaned);
    }
  }
  return terms;
}

function classifyFigure(title) {
  if (DIAGRAM_RE.test(title)) return 'diagram';
  if (CLINICAL_RE.test(title)) return 'clinical';
  return 'histo';
}

function main() {
  const manifest = loadWindowScript(MANIFEST_PATH, 'LESSON_MANIFEST');
  if (!manifest || !Array.isArray(manifest.lessons)) {
    throw new Error('Could not load LESSON_MANIFEST.lessons');
  }

  const imageMap = new Map();
  const images = [];
  const targets = [];
  const lessons = [];
  const targetIdsSeen = new Set();
  let skippedDiagrams = 0;
  let missingFiles = 0;
  let shapeCount = 0;

  for (const meta of manifest.lessons) {
    const lessonPath = path.join(LESSONS_DIR, `bai_${meta.id}.js`);
    const lesson = loadWindowScript(lessonPath, 'LESSON_DATA');
    if (!lesson) {
      throw new Error(`Missing LESSON_DATA in ${lessonPath}`);
    }

    const objList = (lesson.objectives || []).map(o => ({
      key: o.key,
      label: o.label || o.key.toUpperCase(),
      color: o.color || '#1d4ed8',
      text: stripTags(o.text || '')
    }));
    const objMap = new Map(objList.map(o => [o.key.toLowerCase(), o]));

    lessons.push({
      id: meta.id,
      num: meta.num,
      title: meta.title,
      groupId: meta.groupId,
      groupName: meta.groupName,
      objectives: objList
    });

    for (const page of (lesson.pages || [])) {
      for (const f of (page.figures || [])) {
        const title = f.title || '';
        const kind = classifyFigure(title);
        if (kind === 'diagram') {
          skippedDiagrams++;
          continue;
        }

        const cropTop = f.cropTop || 0;
        const cropH = f.cropH || 360;
        const src = f.src;
        if (!fs.existsSync(path.join(ROOT, src))) {
          console.error(`MISSING FILE: ${meta.id}/${f.id} -> ${src}`);
          missingFiles++;
        }

        const key = `${meta.id}|${src}|${cropTop}|${cropH}`;
        let entry = imageMap.get(key);
        if (!entry) {
          entry = {
            key,
            lessonId: meta.id,
            lessonNum: meta.num,
            lessonTitle: meta.title,
            groupId: meta.groupId,
            groupName: meta.groupName,
            src,
            cropTop,
            cropH,
            kind,
            figId: f.id,
            figTitle: title,
            headerNote: f.headerNote ? stripTags(f.headerNote.text) : '',
            annotations: [],
            _annoIds: new Set()
          };
          imageMap.set(key, entry);
          images.push(entry);
        } else {
          // Prefer histo over clinical if ever merged; append headerNote if missing
          if (entry.kind === 'clinical' && kind === 'histo') entry.kind = 'histo';
          if (!entry.headerNote && f.headerNote) entry.headerNote = stripTags(f.headerNote.text);
        }

        for (const a of (f.annotations || [])) {
          if (!a.id || entry._annoIds.has(a.id)) continue;
          const shapes = (a.shapes || []).map(s => {
            shapeCount++;
            if (s.type === 'circle') {
              return { type: 'circle', px: s.px, py: s.py, r: s.r };
            }
            const out = { type: 'ellipse', px: s.px, py: s.py, rx: s.rx, ry: s.ry };
            if (s.rot) out.rot = s.rot;
            if (s.dashed) out.dashed = true;
            return out;
          });
          entry._annoIds.add(a.id);
          entry.annotations.push({
            id: a.id,
            mt: a.mt || 'clinical',
            color: a.color || '#1d4ed8',
            shapes,
            badge: (a.note && a.note.badge) ? a.note.badge : '',
            html: (a.note && a.note.html) ? a.note.html : ''
          });
        }
      }
    }

    // Build MT targets for this lesson from merged histology images (normalized refs to keep file compact)
    for (const entry of images) {
      if (entry.lessonId !== meta.id || entry.kind !== 'histo') continue;
      const baseImg = path.basename(entry.src, path.extname(entry.src));
      for (const a of entry.annotations) {
        if (!/^mt\d+$/i.test(a.mt)) continue;
        if (!a.shapes || a.shapes.length === 0) continue;
        const strongTerms = extractStrongTerms(a.html);
        if (strongTerms.length === 0) continue;

        const targetId = `${meta.id}:${baseImg}:${a.id}`;
        if (targetIdsSeen.has(targetId)) continue;
        targetIdsSeen.add(targetId);

        targets.push({
          id: targetId,
          imageKey: entry.key,
          annoId: a.id,
          lessonId: meta.id,
          mt: a.mt.toLowerCase(),
          badge: a.badge || a.mt.toUpperCase(),
          shortAnswer: strongTerms[0],
          strongTerms
        });
      }
    }
  }

  // Strip internal _annoIds helper
  for (const entry of images) {
    delete entry._annoIds;
  }

  const histoCount = images.filter(i => i.kind === 'histo').length;
  const clinicalCount = images.filter(i => i.kind === 'clinical').length;

  const bank = {
    version: 1,
    stats: {
      totalLessons: lessons.length,
      totalImages: images.length,
      histoImages: histoCount,
      clinicalImages: clinicalCount,
      skippedDiagrams,
      totalTargets: targets.length
    },
    groups: manifest.groups,
    lessons,
    images,
    targets
  };

  const out = `// Auto-generated by scripts/build_quiz_bank.js — DO NOT EDIT MANUALLY\nwindow.QUIZ_BANK = ${JSON.stringify(bank)};\n`;
  fs.writeFileSync(OUT_PATH, out, 'utf8');

  const sizeKB = (Buffer.byteLength(out, 'utf8') / 1024).toFixed(1);
  console.log(`Generated ${OUT_PATH} (${sizeKB} KB)`);
  console.log('Stats:', bank.stats, '| shapes:', shapeCount, '| missingFiles:', missingFiles);

  // Per-lesson coverage check
  const bad = [];
  for (const l of lessons) {
    const h = images.filter(i => i.lessonId === l.id && i.kind === 'histo').length;
    const t = targets.filter(x => x.lessonId === l.id).length;
    if (h < 1 || t < 1) bad.push({ id: l.id, histo: h, targets: t });
  }
  if (bad.length > 0) {
    console.error('COVERAGE WARNING:', bad);
    process.exitCode = 1;
  } else {
    console.log('All 38/38 lessons have >=1 histo image and >=1 MT target.');
  }
  if (missingFiles > 0) process.exitCode = 1;
}

main();

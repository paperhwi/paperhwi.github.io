#!/usr/bin/env node
/**
 * build-notes.mjs — Zero-dependency static site generator for notes/posts/*.md:
 *   1) notes/<slug>/index.html (SEO-ready pre-rendered bilingual HTML + BlogPosting JSON-LD)
 *   2) notes/index.json
 *   3) notes/posts-bundle.js (offline file:// fallback)
 *   4) notes/feed.xml (RSS 2.0 feed optimized for Google, Naver Search Advisor & readers)
 *   5) sitemap.xml (XML sitemap with clean canonical static URLs)
 *
 * Usage: node scripts/build-notes.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const postsDir = path.join(rootDir, 'notes', 'posts');
const notesDir = path.join(rootDir, 'notes');
const indexPath = path.join(notesDir, 'index.json');
const bundlePath = path.join(notesDir, 'posts-bundle.js');
const feedPath = path.join(notesDir, 'feed.xml');
const sitemapPath = path.join(rootDir, 'sitemap.xml');
const SITE = 'https://paperhwi.github.io';

function xmlEsc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function htmlEsc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function attrEsc(str) {
  return htmlEsc(str).replace(/\n/g, ' ');
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\w\u3131-\uD79D\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: normalized };
  const meta = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (val.startsWith('[') && val.endsWith(']')) {
      val = val.slice(1, -1).split(',').map(v => v.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    }
    meta[key] = val;
  }
  return { meta, body: match[2].trim() };
}

function adjustNoteAssetPath(url) {
  if (/^\.\.\/(assets|projects|publications|about|consulting)\//.test(url)) {
    return '../' + url;
  }
  return url;
}

function extractHeroImageUrl(rawBody) {
  const m = String(rawBody || '').match(/!\[[^\]]*\]\(([^)\s]+)\)/);
  if (!m) return `${SITE}/assets/img/og-card.png`;
  const src = m[1];
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith('/')) return `${SITE}${src}`;
  const cleaned = src.replace(/^(\.\.\/)+/, '');
  return `${SITE}/${cleaned}`;
}

function inlineFormat(text) {
  let s = htmlEsc(text);
  const codeTokens = [];
  s = s.replace(/`([^`]+)`/g, (_, code) => {
    const i = codeTokens.length;
    codeTokens.push('<code>' + code + '</code>');
    return '\u0000CODE' + i + '\u0000';
  });
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => {
    return '<img src="' + adjustNoteAssetPath(src) + '" alt="' + alt + '" loading="lazy">';
  });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const ext = /^https?:\/\//i.test(href) ? ' target="_blank" rel="noopener"' : '';
    return '<a href="' + adjustNoteAssetPath(href) + '"' + ext + '>' + label + '</a>';
  });
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');
  s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)]);
  return s;
}

function renderMarkdown(md) {
  const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
  const out = [];
  const toc = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*$/.test(line)) { i++; continue; }

    const fence = line.match(/^```([\w-]*)\s*$/);
    if (fence) {
      const lang = fence[1] || '';
      const buf = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      out.push('<pre><code class="lang-' + htmlEsc(lang) + '">' + htmlEsc(buf.join('\n')) + '</code></pre>');
      continue;
    }

    if (/^\s*(?:---|\*\*\*|___)\s*$/.test(line)) {
      out.push('<hr>');
      i++;
      continue;
    }

    const h = line.match(/^(#{1,4})\s+(.+)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2].trim();
      const id = slugify(text) || ('sec-' + toc.length);
      if (level === 2 || level === 3) {
        toc.push({ level, text: text.replace(/[*`]/g, ''), id });
      }
      out.push('<h' + level + ' id="' + id + '">' + inlineFormat(text) + '</h' + level + '>');
      i++;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const bq = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        bq.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      out.push('<blockquote><p>' + bq.map(inlineFormat).join('<br>') + '</p></blockquote>');
      continue;
    }

    if (line.indexOf('|') !== -1 && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
      const headerCells = line.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].indexOf('|') !== -1 && !/^\s*$/.test(lines[i])) {
        rows.push(lines[i].replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
        i++;
      }
      let tbl = '<table><thead><tr>' + headerCells.map(c => '<th>' + inlineFormat(c) + '</th>').join('') + '</tr></thead><tbody>';
      tbl += rows.map(r => '<tr>' + r.map(c => '<td>' + inlineFormat(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
      out.push(tbl);
      continue;
    }

    if (/^\s*[-*+]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        const rawItem = lines[i].replace(/^\s*[-*+]\s+/, '').replace(/^\[ \]\s+/, '☐ ').replace(/^\[x\]\s+/i, '☑ ');
        items.push('<li>' + inlineFormat(rawItem) + '</li>');
        i++;
      }
      out.push('<ul>' + items.join('') + '</ul>');
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const oitems = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        oitems.push('<li>' + inlineFormat(lines[i].replace(/^\s*\d+\.\s+/, '')) + '</li>');
        i++;
      }
      out.push('<ol>' + oitems.join('') + '</ol>');
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !/^```/.test(lines[i]) &&
      !/^>\s?/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^\s*(?:---|\*\*\*|___)\s*$/.test(lines[i])
    ) {
      para.push(lines[i].trim());
      i++;
    }
    out.push('<p>' + inlineFormat(para.join(' ')) + '</p>');
  }

  return { html: out.join('\n'), toc };
}

function estimateReadMin(body) {
  const firstHalf = body.split('<!-- lang:en -->')[0] || body;
  const words = firstHalf.trim().split(/\s+/).filter(Boolean).length;
  const chars = firstHalf.replace(/\s+/g, '').length;
  return Math.max(1, Math.round(Math.max(words / 210, chars / 550)));
}

function buildStaticNoteHtml(entry, rawBody, prev, next) {
  const parts = rawBody.split('<!-- lang:en -->');
  const koMd = (parts[0] || '').trim();
  const enMd = (parts.length > 1 ? parts[1] : parts[0]).trim();
  const koRendered = renderMarkdown(koMd);
  const enRendered = renderMarkdown(enMd);

  const canonical = `${SITE}/notes/${encodeURIComponent(entry.slug)}/`;
  const ogImage = extractHeroImageUrl(rawBody);
  const titleKo = entry.titleKo || entry.titleEn;
  const titleEn = entry.titleEn || entry.titleKo;
  const summaryKo = entry.summaryKo || entry.summaryEn;
  const summaryEn = entry.summaryEn || entry.summaryKo;
  const tagsHtml = (entry.tags || []).map(t => `<span class="badge">${htmlEsc(t)}</span>`).join('');

  const koTocHtml = koRendered.toc.map(item =>
    `<a href="#${attrEsc(item.id)}" class="toc-h${item.level}">${htmlEsc(item.text)}</a>`
  ).join('');
  const enTocHtml = enRendered.toc.map(item =>
    `<a href="#${attrEsc(item.id)}" class="toc-h${item.level}">${htmlEsc(item.text)}</a>`
  ).join('');

  const prevHtml = prev
    ? `<a class="inline-action" href="../${encodeURIComponent(prev.slug)}/" data-en="← ${attrEsc(prev.titleEn || prev.titleKo)}">← ${htmlEsc(prev.titleKo || prev.titleEn)}</a>`
    : '<span></span>';
  const nextHtml = next
    ? `<a class="inline-action" href="../${encodeURIComponent(next.slug)}/" data-en="${attrEsc(next.titleEn || next.titleKo)} →">${htmlEsc(next.titleKo || next.titleEn)} →</a>`
    : '<span></span>';

  const liShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonical)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${titleKo} — Jong-Hwi Kim`)}&url=${encodeURIComponent(canonical)}`;

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: titleKo,
    alternativeHeadline: titleEn,
    description: summaryKo,
    datePublished: entry.date,
    dateModified: entry.date,
    inLanguage: ['ko', 'en'],
    url: canonical,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    image: ogImage,
    keywords: (entry.tags || []).join(', '),
    author: {
      '@type': 'Person',
      name: 'Jong-Hwi Kim',
      alternateName: '김종휘',
      url: `${SITE}/`,
      sameAs: 'https://orcid.org/0009-0008-1835-9659'
    },
    publisher: {
      '@type': 'Person',
      name: 'Jong-Hwi Kim',
      url: `${SITE}/`
    }
  }, null, 2);

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${attrEsc(summaryKo)}">
  <meta name="author" content="Jong-Hwi Kim">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Jong-Hwi Kim | paperhwi">
  <meta property="og:url" content="${attrEsc(canonical)}">
  <meta property="og:title" content="${attrEsc(titleKo)} | 김종휘 (Jong-Hwi Kim)">
  <meta property="og:description" content="${attrEsc(summaryKo)}">
  <meta property="og:image" content="${attrEsc(ogImage)}">
  <meta property="article:published_time" content="${attrEsc(entry.date)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${attrEsc(titleEn)} | Jong-Hwi Kim">
  <meta name="twitter:description" content="${attrEsc(summaryEn)}">
  <meta name="twitter:image" content="${attrEsc(ogImage)}">
  <link rel="canonical" href="${attrEsc(canonical)}">
  <link rel="alternate" type="application/rss+xml" title="Jong-Hwi Kim — Notes RSS" href="${SITE}/notes/feed.xml">
  <title data-title-en="${attrEsc(titleEn)} | Jong-Hwi Kim">${htmlEsc(titleKo)} | 김종휘 (Jong-Hwi Kim)</title>
  <script type="application/ld+json">
${jsonLd}
  </script>
  <link rel="icon" type="image/svg+xml" href="../../assets/img/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="../../assets/css/main.css">
</head>
<body>

<header class="site-header">
  <div class="wrap nav-bar">
    <a href="../../" class="brand-mark">
      <span class="brand-glyph">JK</span>
      <span>Jong-Hwi Kim</span>
      <span class="sub">paperhwi</span>
    </a>
    <nav class="nav-links" aria-label="Main navigation">
      <a href="../../projects/" data-en="Projects">Projects</a>
      <a href="../../publications/" data-en="Publications">Publications</a>
      <a href="../" class="active" data-en="Notes">Notes</a>
      <a href="../../about/" data-en="About">About</a>
      <a href="../../consulting/" class="nav-consulting" data-en="MediBioDraft">MediBioDraft</a>
    </nav>
    <div class="nav-right">
      <div class="lang-switch" role="group" aria-label="Language switch">
        <button type="button" data-lang="ko" class="active">KOR</button>
        <button type="button" data-lang="en">ENG</button>
      </div>
      <button class="burger" aria-label="Menu" aria-expanded="false">☰</button>
    </div>
  </div>
</header>

<main>
  <div class="wrap">
    <div class="article-layout">
      <article>
        <a href="../" class="article-back" data-en="← Back to all notes">← 전체 노트 목록으로</a>
        <header class="article-header">
          <div class="article-meta">
            <span class="cat">${htmlEsc(entry.category)}</span>
            <span>·</span><span>${htmlEsc(entry.date)}</span>
            <span>·</span><span data-en="${entry.readMin} min read">${entry.readMin}분 읽기</span>
          </div>
          <h1 data-en="${attrEsc(titleEn)}">${htmlEsc(titleKo)}</h1>
          <p class="article-summary" data-en="${attrEsc(summaryEn)}">${htmlEsc(summaryKo)}</p>
          ${tagsHtml ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:16px;">${tagsHtml}</div>` : ''}
        </header>

        <div class="md-body" id="post-body-ko">
${koRendered.html}
        </div>
        <div class="md-body" id="post-body-en" hidden>
${enRendered.html}
        </div>

        <aside class="note-cta-box" aria-label="Collaboration and consulting">
          <div class="note-cta-kicker" data-en="COLLABORATE · CONSULT">협업 · 분석 컨설팅</div>
          <h3 data-en="Need a second pair of eyes on your data or looking to collaborate?">비슷한 데이터 분석이 막히셨거나, 공동연구를 논의하고 싶으신가요?</h3>
          <p data-en="I partner with clinicians, wet-lab PIs, and computational researchers through academic collaborations or structured MediBioDraft consulting (free 1–2 business day initial data review).">임상의·웻랩 연구실·전산 연구자와 학술 공동연구 및 MediBioDraft 분석 컨설팅(1–2 영업일 무료 사전 검토)으로 함께 일합니다.</p>
          <div class="note-cta-actions">
            <a href="../../consulting/#contact" class="btn btn-primary btn-sm"><span data-en="Request free data review">무료 데이터 검토 신청</span><span class="arr">→</span></a>
            <a href="../../consulting/checklist/" class="btn btn-ghost btn-sm" data-en="Reviewer defense checklist">리뷰어 방어 체크리스트</a>
            <a href="../../about/#collaborate" class="inline-action secondary" data-en="Academic collaboration →">학술 공동연구 안내 →</a>
          </div>
        </aside>

        <div id="share-bar" style="margin-top:36px;padding:18px 0;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
          <span style="font-family:var(--mono);font-size:11.5px;color:var(--muted);letter-spacing:0.06em;" data-en="SHARE THIS NOTE">이 글 공유하기</span>
          <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="inline-action" id="btn-copy-url" data-en="Copy link">링크 복사</button>
            <a class="inline-action secondary" href="${attrEsc(liShare)}" target="_blank" rel="noopener">LinkedIn ↗</a>
            <a class="inline-action secondary" href="${attrEsc(xShare)}" target="_blank" rel="noopener">X / Twitter ↗</a>
            <a class="inline-action secondary" href="../feed.xml" target="_blank" rel="noopener">RSS ↗</a>
          </div>
        </div>

        <nav id="post-nav" style="margin-top:12px;padding-top:24px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;">
          ${prevHtml}
          ${nextHtml}
        </nav>
      </article>

      <aside class="toc-box" id="toc-box" aria-label="Table of contents"${koRendered.toc.length || enRendered.toc.length ? '' : ' style="display:none;"'}>
        <h4 data-en="On this page">목차</h4>
        <div id="toc-links-ko">${koTocHtml}</div>
        <div id="toc-links-en" hidden>${enTocHtml}</div>
      </aside>
    </div>
  </div>
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="../../" class="brand-mark">
          <span class="brand-glyph">JK</span>
          <span>Jong-Hwi Kim</span>
        </a>
        <p data-en="School of Biological Sciences, Seoul National University. Research across wet-lab biology, computational omics, and generative AI.">서울대학교 자연과학대학 생명과학부. Wet-lab 생물학, 계산 오믹스, 생성형 AI의 교차점에서 연구하고 기록합니다.</p>
      </div>
      <div class="footer-col">
        <h4 data-en="Research">Research</h4>
        <ul>
          <li><a href="../../projects/" data-en="Projects (13)">프로젝트 (13)</a></li>
          <li><a href="../../publications/" data-en="Publications">논문 목록</a></li>
          <li><a href="../" data-en="Notes &amp; Thoughts">생각 · 노트</a></li>
          <li><a href="../../consulting/checklist/" data-en="Reviewer Checklist">리뷰어 방어 체크리스트</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4 data-en="Profile">Profile</h4>
        <ul>
          <li><a href="../../about/" data-en="About &amp; CV">소개 · 약력</a></li>
          <li><a href="../../about/#collaborate" data-en="Open Collaborations">열린 공동연구</a></li>
          <li><a href="../../consulting/" data-en="MediBioDraft Consulting">MediBioDraft 컨설팅</a></li>
          <li><a href="https://github.com/paperhwi" target="_blank" rel="noopener">GitHub ↗</a></li>
          <li><a href="https://www.linkedin.com/in/jong-hwi-kim-49a9b9224/" target="_blank" rel="noopener">LinkedIn ↗</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4 data-en="Contact">Contact</h4>
        <ul>
          <li><a href="mailto:paperhwi@snu.ac.kr">paperhwi@snu.ac.kr</a></li>
          <li><a href="../../consulting/#contact" data-en="Consulting inquiry →">분석 컨설팅 문의 →</a></li>
          <li style="color:var(--muted);font-size:13px;" data-en="Seoul, Republic of Korea">서울특별시 관악구</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Jong Hwi Kim</span>
      <span>Self driven researcher in the post singularity era</span>
    </div>
  </div>
</footer>

<script src="../../assets/js/site.js"></script>
<script>
(function () {
  function syncPostLang(lang) {
    var en = lang === 'en';
    var koBody = document.getElementById('post-body-ko');
    var enBody = document.getElementById('post-body-en');
    var koToc = document.getElementById('toc-links-ko');
    var enToc = document.getElementById('toc-links-en');
    if (koBody) koBody.hidden = en;
    if (enBody) enBody.hidden = !en;
    if (koToc) koToc.hidden = en;
    if (enToc) enToc.hidden = !en;
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncPostLang(window.PaperhwiSite ? window.PaperhwiSite.getLang() : 'ko');
    var copyBtn = document.getElementById('btn-copy-url');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var urlToCopy = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(urlToCopy).then(function () {
            var old = copyBtn.textContent;
            copyBtn.textContent = window.PAPERHWI_LANG === 'en' ? 'Copied!' : '복사 완료!';
            setTimeout(function () { copyBtn.textContent = old; }, 1600);
          });
        }
      });
    }
  });
  window.addEventListener('paperhwi:langchange', function (e) {
    syncPostLang(e.detail.lang);
  });
})();
</script>
</body>
</html>
`;
}

const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md')).sort().reverse();
const index = [];
const posts = {};
const bodies = {};

for (const file of files) {
  const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
  const { meta, body } = parseFrontmatter(raw);
  const slug = meta.slug || file.replace(/\.md$/, '');
  const entry = {
    slug,
    url: `${slug}/`,
    file: `posts/${file}`,
    date: meta.date || '2026-01-01',
    category: meta.category || 'Essay',
    titleKo: meta.titleKo || meta.title || slug,
    titleEn: meta.titleEn || meta.title || meta.titleKo || slug,
    summaryKo: meta.summaryKo || meta.summary || '',
    summaryEn: meta.summaryEn || meta.summary || meta.summaryKo || '',
    tags: Array.isArray(meta.tags) ? meta.tags : [],
    readMin: estimateReadMin(body)
  };
  index.push(entry);
  posts[slug] = raw;
  bodies[slug] = body;
}

index.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

// Generate static HTML page per post: notes/<slug>/index.html
for (let i = 0; i < index.length; i++) {
  const entry = index[i];
  const prev = i > 0 ? index[i - 1] : null;
  const next = i < index.length - 1 ? index[i + 1] : null;
  const outDir = path.join(notesDir, entry.slug);
  fs.mkdirSync(outDir, { recursive: true });
  const html = buildStaticNoteHtml(entry, bodies[entry.slug], prev, next);
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

fs.writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n', 'utf8');
fs.writeFileSync(
  bundlePath,
  '/* Auto-generated by scripts/build-notes.mjs (fallback for offline file:// viewing) */\n' +
  'window.PAPERHWI_NOTES_BUNDLE = ' + JSON.stringify({ index, posts }, null, 2) + ';\n',
  'utf8'
);

// Build RSS 2.0 feed (notes/feed.xml) — bilingual & Naver Search Advisor compatible
const rssItems = index.map(p => {
  const link = `${SITE}/notes/${encodeURIComponent(p.slug)}/`;
  const pubDate = new Date(`${p.date}T00:00:00Z`).toUTCString();
  const title = p.titleKo && p.titleEn && p.titleKo !== p.titleEn
    ? `${p.titleKo} (${p.titleEn})`
    : (p.titleKo || p.titleEn);
  const desc = p.summaryKo || p.summaryEn;
  return `    <item>
      <title>${xmlEsc(title)}</title>
      <link>${xmlEsc(link)}</link>
      <guid isPermaLink="true">${xmlEsc(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${xmlEsc(p.category)}</category>
      <description>${xmlEsc(desc)}</description>
    </item>`;
}).join('\n');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>김종휘 (Jong-Hwi Kim) — Research Notes &amp; MediBioDraft</title>
    <link>${SITE}/notes/</link>
    <atom:link href="${SITE}/notes/feed.xml" rel="self" type="application/rss+xml" />
    <description>생물학, 임상 생물통계, 단일세포·멀티오믹스, 생성형 바이오 AI에 관한 연구 노트 — 김종휘 (서울대학교 생명과학부 · MediBioDraft).</description>
    <language>ko</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;
fs.writeFileSync(feedPath, rssXml, 'utf8');

// Build sitemap.xml with clean canonical static URLs
const today = new Date().toISOString().slice(0, 10);
const corePages = [
  { loc: `${SITE}/`, changefreq: 'weekly', priority: '1.0' },
  { loc: `${SITE}/projects/`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${SITE}/publications/`, changefreq: 'monthly', priority: '0.9' },
  { loc: `${SITE}/notes/`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${SITE}/about/`, changefreq: 'monthly', priority: '0.8' },
  { loc: `${SITE}/consulting/`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${SITE}/consulting/checklist/`, changefreq: 'monthly', priority: '0.85' }
];
const noteUrls = index.map(p => ({
  loc: `${SITE}/notes/${encodeURIComponent(p.slug)}/`,
  lastmod: p.date,
  changefreq: 'monthly',
  priority: '0.8'
}));
const allUrls = [...corePages.map(u => ({ ...u, lastmod: today })), ...noteUrls];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(u => `  <url>
    <loc>${xmlEsc(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');

console.log(`Built ${index.length} static note page(s) -> notes/<slug>/index.html, index.json, posts-bundle.js, notes/feed.xml, sitemap.xml`);

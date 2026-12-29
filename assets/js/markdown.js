/* ==========================================================================
   markdown.js — Clean Zero-Dependency Markdown Parser + Frontmatter Extractor
   Supports: YAML-like frontmatter, headings (with slug IDs for TOC), paragraphs,
   bold, italic, inline code, fenced code blocks, blockquotes, ul/ol lists,
   tables, horizontal rules, links, and images.
   ========================================================================== */
(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .replace(/<[^>]+>/g, '')
      .replace(/[^\w\u3131-\uD79D\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
  }

  function parseFrontmatter(raw) {
    var normalized = raw.replace(/\r\n/g, '\n');
    var match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!match) return { meta: {}, body: normalized };
    var meta = {};
    match[1].split('\n').forEach(function (line) {
      var idx = line.indexOf(':');
      if (idx === -1) return;
      var key = line.slice(0, idx).trim();
      var val = line.slice(idx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (val.startsWith('[') && val.endsWith(']')) {
        val = val.slice(1, -1).split(',').map(function (v) {
          return v.trim().replace(/^["']|["']$/g, '');
        }).filter(Boolean);
      }
      meta[key] = val;
    });
    return { meta: meta, body: match[2] };
  }

  function inlineFormat(text) {
    var s = escapeHtml(text);
    // Code spans first (protect contents)
    var codeTokens = [];
    s = s.replace(/`([^`]+)`/g, function (_, code) {
      var i = codeTokens.length;
      codeTokens.push('<code>' + code + '</code>');
      return '\u0000CODE' + i + '\u0000';
    });
    // Images
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');
    // Links
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, href) {
      var ext = /^https?:\/\//i.test(href) ? ' target="_blank" rel="noopener"' : '';
      return '<a href="' + href + '"' + ext + '>' + label + '</a>';
    });
    // Bold & Italic
    s = s.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');
    // Restore code spans
    s = s.replace(/\u0000CODE(\d+)\u0000/g, function (_, idx) {
      return codeTokens[Number(idx)];
    });
    return s;
  }

  function renderMarkdown(md) {
    var lines = md.replace(/\r\n/g, '\n').split('\n');
    var out = [];
    var toc = [];
    var i = 0;

    while (i < lines.length) {
      var line = lines[i];

      // Blank line
      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      // Fenced code block
      var fence = line.match(/^```([\w-]*)\s*$/);
      if (fence) {
        var lang = fence[1] || '';
        var buf = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          buf.push(lines[i]);
          i++;
        }
        i++; // consume closing ```
        out.push('<pre><code class="lang-' + escapeHtml(lang) + '">' + escapeHtml(buf.join('\n')) + '</code></pre>');
        continue;
      }

      // Horizontal rule
      if (/^\s*(?:---|\*\*\*|___)\s*$/.test(line)) {
        out.push('<hr>');
        i++;
        continue;
      }

      // Heading
      var h = line.match(/^(#{1,4})\s+(.+)$/);
      if (h) {
        var level = h[1].length;
        var text = h[2].trim();
        var id = slugify(text) || ('sec-' + toc.length);
        if (level === 2 || level === 3) {
          toc.push({ level: level, text: text.replace(/[*`]/g, ''), id: id });
        }
        out.push('<h' + level + ' id="' + id + '">' + inlineFormat(text) + '</h' + level + '>');
        i++;
        continue;
      }

      // Blockquote
      if (/^>\s?/.test(line)) {
        var bq = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          bq.push(lines[i].replace(/^>\s?/, ''));
          i++;
        }
        out.push('<blockquote><p>' + bq.map(inlineFormat).join('<br>') + '</p></blockquote>');
        continue;
      }

      // Table
      if (line.indexOf('|') !== -1 && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
        var headerCells = line.replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); });
        i += 2;
        var rows = [];
        while (i < lines.length && lines[i].indexOf('|') !== -1 && !/^\s*$/.test(lines[i])) {
          rows.push(lines[i].replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }));
          i++;
        }
        var tbl = '<table><thead><tr>' + headerCells.map(function (c) { return '<th>' + inlineFormat(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
        tbl += rows.map(function (r) {
          return '<tr>' + r.map(function (c) { return '<td>' + inlineFormat(c) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table>';
        out.push(tbl);
        continue;
      }

      // Unordered list
      if (/^\s*[-*+]\s+/.test(line)) {
        var items = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          items.push('<li>' + inlineFormat(lines[i].replace(/^\s*[-*+]\s+/, '')) + '</li>');
          i++;
        }
        out.push('<ul>' + items.join('') + '</ul>');
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        var oitems = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          oitems.push('<li>' + inlineFormat(lines[i].replace(/^\s*\d+\.\s+/, '')) + '</li>');
          i++;
        }
        out.push('<ol>' + oitems.join('') + '</ol>');
        continue;
      }

      // Paragraph
      var para = [];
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

    return { html: out.join('\n'), toc: toc };
  }

  function estimateReadMin(text) {
    var words = (text || '').trim().split(/\s+/).filter(Boolean).length;
    var chars = (text || '').replace(/\s+/g, '').length;
    // Handle both English words (~200 wpm) and Korean characters (~450 cpm)
    var mins = Math.max(1, Math.round(Math.max(words / 210, chars / 550)));
    return mins;
  }

  window.PaperhwiMarkdown = {
    parseFrontmatter: parseFrontmatter,
    render: renderMarkdown,
    estimateReadMin: estimateReadMin
  };
})();

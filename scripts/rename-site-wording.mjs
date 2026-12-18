// One-off codemod: user-facing wording "Site" → "Business Center" (or, with
// --area, "Location" → "Area").
// Only string literals, template text and JSX text are touched; identifiers,
// object keys, import paths, collection names ('sites'), field names
// ('siteId'), routes ('/sites') and role ids ('site_manager') are left alone.
// Usage: node scripts/rename-site-wording.mjs [--write] files...
import ts from 'typescript';
import { readFileSync, writeFileSync } from 'node:fs';

const write = process.argv.includes('--write');
const area = process.argv.includes('--area');
const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const word = area
  ? /\b(Locations|Location|locations|location)\b(?![-_/.]?[A-Za-z]*Id\b)/g
  : /\b(Sites|Site|sites|site)\b(?![-_/.]?[A-Za-z]*Id\b)/g;
const map = area
  ? {
      Locations: 'Areas',
      Location: 'Area',
      locations: 'areas',
      location: 'area',
    }
  : {
      Sites: 'Business Centers',
      Site: 'Business Center',
      sites: 'business centers',
      site: 'business center',
    };
/** Text that is prose for people, not a code token. */
// With --area, GPS/geolocation, stock ("stock locations" = stores) and document
// wording keep the word "location".
const keepArea =
  /GPS|permission|determined|Capture location|location attendance|Location evidence|Location coordinates|Stock locations|Document location|physical location|evidence reference|server timestamps/i;
function isProse(text) {
  if (area && keepArea.test(text)) return false;
  if (!word.test(text)) return false;
  word.lastIndex = 0;
  const t = text.trim();
  if (/^[a-z0-9_./:-]+$/.test(t)) return false; // identifiers, keys, paths, ids, routes
  if (/^[/#.]/.test(t)) return false; // routes, selectors
  return true;
}
const replaceProse = (s) =>
  s.replace(word, (m, w, off, all) => {
    const prev = all.slice(Math.max(0, off - 1), off);
    const next = all.slice(off + m.length, off + m.length + 1);
    if (/[_/.$-]/.test(prev) || /[_/$]/.test(next)) return m; // part of a token like site_manager, /sites, on-site
    return map[w];
  });
let total = 0;
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  const sf = ts.createSourceFile(
    f,
    src,
    ts.ScriptTarget.Latest,
    true,
    f.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const edits = [];
  const visit = (n) => {
    // Skip import/export specifiers, property names (object keys) and element access keys.
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return;
    let text, start, end;
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      if (n.parent && ts.isLiteralTypeNode(n.parent)) return;
      start = n.getStart(sf) + 1;
      end = n.getEnd() - 1;
    } else if (
      ts.isTemplateHead(n) ||
      ts.isTemplateMiddle(n) ||
      ts.isTemplateTail(n)
    ) {
      start = n.getStart(sf) + 1;
      end = n.getEnd() - (ts.isTemplateTail(n) ? 1 : 2);
    } else if (ts.isJsxText(n)) {
      start = n.getStart(sf);
      end = n.getEnd();
    }
    if (start !== undefined) {
      text = src.slice(start, end);
      if (isProse(text)) {
        const out = replaceProse(text);
        if (out !== text) edits.push([start, end, out, text]);
      }
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  if (!edits.length) continue;
  let out = src;
  for (const [s, e, t] of edits.sort((a, b) => b[0] - a[0]))
    out = out.slice(0, s) + t + out.slice(e);
  total += edits.length;
  for (const [, , t, o] of edits.reverse())
    console.log(
      `${f}: ${JSON.stringify(o.trim().slice(0, 90))} → ${JSON.stringify(t.trim().slice(0, 90))}`,
    );
  if (write) writeFileSync(f, out);
}
console.log(`${total} change(s)${write ? ' written' : ' (dry run)'}`);

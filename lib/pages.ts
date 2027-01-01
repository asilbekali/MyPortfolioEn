/** Cuts a text into book pages of about the same size. */

const SIZE = 760;
/** A new paragraph also takes room on the page. */
const GAP = 45;

/** A line with --- starts a new page. */
export function toPages(text: string) {
  return text
    .replace(/\r/g, "")
    .split(/\n\s*-{3,}\s*\n/)
    .flatMap(cut);
}

function cut(text: string) {
  const pages: string[] = [];
  let page: string[] = [];
  let room = SIZE;
  const close = () => {
    if (page.length) pages.push(page.join("\n\n"));
    page = [];
    room = SIZE;
  };

  for (const raw of text.split(/\n\s*\n/)) {
    let para = raw.trim();
    while (para) {
      const size = para.length + GAP + (para.match(/\n/g)?.length || 0) * 25;
      if (size <= room) {
        page.push(para);
        room -= size;
        break;
      }
      if (room < 220) {
        close();
        continue;
      }
      // Stop after a sentence if one ends here, otherwise after a word.
      const part = para.slice(0, room - GAP);
      const stop = Math.max(part.lastIndexOf(". "), part.lastIndexOf("! "), part.lastIndexOf("? "), part.lastIndexOf("\n"));
      const at = stop > room * 0.45 ? stop + 1 : part.lastIndexOf(" ") > 0 ? part.lastIndexOf(" ") : part.length;
      page.push(para.slice(0, at).trim());
      para = para.slice(at).trim();
      close();
    }
  }
  close();
  return pages;
}

/** Takes the book out of a Project Gutenberg text file: no notices, no hard line breaks. */
export function cleanBook(file: string) {
  let text = file.replace(/^\uFEFF/, "").replace(/\r/g, "");
  const start = text.match(/\*\*\* ?START OF (?:THE|THIS) PROJECT GUTENBERG[^\n]*\n/i);
  if (start) text = text.slice(start.index! + start[0].length);
  const end = text.search(/\*\*\* ?END OF (?:THE|THIS) PROJECT GUTENBERG/i);
  if (end > 0) text = text.slice(0, end);

  return text
    .replace(/\[(?:Illustration|Footnote)[^\]]*\]/gi, "")
    .split(/\n\s*\n/)
    .map((p) => {
      const lines = p.split("\n").map((l) => l.trim()).filter(Boolean);
      const longest = Math.max(0, ...lines.map((l) => l.length));
      // Long lines are one paragraph. Short ones are a poem, a list or a title page.
      return lines.join(longest > 55 ? " " : "\n").replace(/_([^_\n]+)_/g, "$1").replace(/[ \t]{2,}/g, " ");
    })
    .filter((p) => p && !/^Produced by|^Transcriber|^E-?text prepared/i.test(p))
    .join("\n\n");
}

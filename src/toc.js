// Turns the headings of a Markdown document into a nested list of links.

/** GitHub-style anchor: lower case, spaces to dashes, punctuation dropped. */
export function slug(text) {
  return text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
}

export function toc(markdown) {
  const lines = [];
  for (const line of markdown.split('\n')) {
    const m = /^(#{1,6})\s+(.+?)\s*#*$/.exec(line);
    if (!m) continue;
    const depth = m[1].length;
    lines.push(`${'  '.repeat(depth - 1)}- [${m[2]}](#${slug(m[2])})`);
  }
  return lines.join('\n');
}

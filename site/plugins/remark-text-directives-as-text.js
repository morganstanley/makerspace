// "micro:bit" parses as a text directive (":bit"), which Docusaurus only
// turns back into text after building the table of contents, so headings
// such as "What is a micro:bit?" lost ":bit" there. The site uses no text
// directives, so this puts them back as text before anything else runs.
// Container directives (::: admonitions) are left alone.
function toText(node) {
  const label = (node.children ?? []).map((c) => c.value ?? '').join('');
  return { type: 'text', value: `:${node.name}${label ? `[${label}]` : ''}` };
}

function walk(node) {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    if (child.type === 'textDirective') return toText(child);
    walk(child);
    return child;
  });
}

export default function remarkTextDirectivesAsText() {
  return walk;
}

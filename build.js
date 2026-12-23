import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { marked } from "marked";
import hljs from "highlight.js";

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

marked.use({ renderer: {
    code({ text, lang }) {
        const out = lang && hljs.getLanguage(lang) ? hljs.highlight(text, { language: lang })
            : lang === "text" ? { value: esc(text) } : hljs.highlightAuto(text);
        const pre = `<pre><code class="hljs">${out.value}</code></pre>`;
        return lang === "text" ? pre : `<div class="code-box">${pre}<button type="button">copy</button></div>`;
    }
}});

function load(file) {
    const raw = readFileSync(`blog/md/${file}`, "utf8").replace(/\r\n/g, "\n");
    const [, header = "", body = raw] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || [];
    const meta = {};
    for (const line of header.split("\n")) {
        const i = line.indexOf(":");
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
    }
    return { slug: file.slice(0, -3), meta, body };
}

const info = m => esc(`${(m.date || "").slice(0, 10)} ${m.tags || ""}`);

const page = (title, nav, main, script = "") => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <link rel="icon" href="../Images/favicon.ico" type="image/x-icon">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap">
    <link rel="stylesheet" href="../style.css">
    <link rel="stylesheet" href="code.css">
</head>
<body class="tty">
    <nav>
        <a href="../index.html">Home/</a>
        ${nav}
        <a href="../Interests/index.html">Interests/</a>
    </nav>
    <main>${main}</main>${script}
</body>
</html>
`;

const posts = readdirSync("blog/md").filter(f => f.endsWith(".md")).map(load)
    .sort((a, b) => (b.meta.date || "").localeCompare(a.meta.date || ""));

for (const { slug, meta, body } of posts) {
    writeFileSync(`blog/${slug}.html`, page(
        `ash | ${meta.title}`,
        `<a href="index.html">Blog/</a>`,
        `<article><h1>${esc(meta.title)}</h1><p>${info(meta)}</p>${marked.parse(body)}</article>`,
        `\n    <script src="copy.js"></script>`
    ));
}

writeFileSync("blog/index.html", page("ash | Blog", "", "<h1>Index of /Blog</h1>" + posts.map(({ slug, meta }) =>
    `<article><h2><a href="${slug}.html">${esc(meta.title)}</a></h2><p>${info(meta)}</p><p>${esc(meta.summary || "")}</p></article>`
).join("\n")));

console.log(`built ${posts.length} posts`);

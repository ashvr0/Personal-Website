async function loadPost(slug) {
    const res = await fetch(`md/${slug}.md`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = (await res.text()).replace(/\r\n/g, "\n");
    const [, header = "", body = raw] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || [];
    const meta = {};
    for (const line of header.split("\n")) {
        const i = line.indexOf(":");
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
    }
    return { meta, body };
}

function add(parent, tag, text) {
    const el = parent.appendChild(document.createElement(tag));
    el.textContent = text;
    return el;
}

function addCopyButton(block) {
    const pre = block.parentElement;
    const box = document.createElement("div");
    box.className = "code-box";
    pre.replaceWith(box);
    box.appendChild(pre);

    const button = add(box, "button", "copy");
    button.type = "button";
    button.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(block.textContent.trimEnd());
            button.textContent = "copied";
        } catch {
            button.textContent = "failed";
        }
        setTimeout(() => button.textContent = "copy", 1500);
    });
}

const info = meta => `${(meta.date || "").slice(0, 10)} ${meta.tags || ""}`;

async function showPost(el) {
    const slug = new URLSearchParams(location.search).get("p") || "";
    try {
        if (!/^[a-z0-9-]+$/i.test(slug)) throw new Error("bad name");
        const { meta, body } = await loadPost(slug);
        document.title = `ash | ${meta.title}`;
        el.innerHTML = marked.parse(body);
        const title = document.createElement("h1");
        title.textContent = meta.title;
        const date = document.createElement("p");
        date.textContent = info(meta);
        el.prepend(title, date);
        el.querySelectorAll("pre code").forEach(block => {
            hljs.highlightElement(block);
            if (!block.classList.contains("language-text")) addCopyButton(block);
        });
    } catch (error) {
        console.error(error);
        el.textContent = "Post not found.";
    }
}

async function showList(el) {
    const slugs = await (await fetch("posts.json")).json();
    for (const slug of slugs) {
        const { meta } = await loadPost(slug);
        const item = add(el, "article", "");
        const link = add(add(item, "h2", ""), "a", meta.title);
        link.href = `post.html?p=${slug}`;
        add(item, "p", info(meta));
        add(item, "p", meta.summary || "");
    }
}

const post = document.getElementById("post");
if (post) showPost(post);
else showList(document.getElementById("list"));

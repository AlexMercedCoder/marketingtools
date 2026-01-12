export function renderBlogTemplateTool(container) {
  container.innerHTML = `
    <div class="grid">
        <div class="s12 m6">
            <article class="round">
                <header><h5>Blog Post Config</h5></header>
                <div class="field label border">
                    <input type="text" id="blog-title">
                    <label>Post Title</label>
                </div>
                <div class="field label border">
                    <input type="text" id="blog-slug">
                    <label>Slug</label>
                </div>
                <div class="field label border">
                    <input type="text" id="blog-author" value="Guest">
                    <label>Author</label>
                </div>
                 <div class="field label border">
                    <input type="text" id="blog-keywords">
                    <label>Target Keywords (comma sep)</label>
                </div>
                <div class="mt-2">
                    <button class="fill full-width" id="btn-gen-template">Generate Template</button>
                </div>
            </article>
             <article class="round tertiary-container">
                <header><h5>Marketing Tip 💡</h5></header>
                <p>Use frontmatter (the YAML block at the top) to pass structured data to your static site generator (like Astro, Hugo, or Jekyll). This powers your meta tags!</p>
            </article>
        </div>
        <div class="s12 m6">
            <article class="round">
                <header><h5>Markdown Output</h5></header>
                <div class="field textarea border">
                    <textarea id="blog-output" rows="20" readonly class="code"></textarea>
                </div>
                 <button class="border full-width" id="btn-copy-template">Copy Markdown</button>
            </article>
        </div>
    </div>
  `;

  const generate = () => {
      const title = document.getElementById('blog-title').value;
      const slug = document.getElementById('blog-slug').value;
      const author = document.getElementById('blog-author').value;
      const keywords = document.getElementById('blog-keywords').value;
      const date = new Date().toISOString().split('T')[0];

      const template = `---
title: "${title}"
slug: "${slug}"
date: ${date}
author: "${author}"
description: "Enter a compelling summary here..."
keywords: [${keywords.split(',').map(k => `"${k.trim()}"`).join(', ')}]
image: "/images/${slug}.png"
draft: true
---

# ${title}

## Introduction
*Hook the reader. Briefly state the problem and the solution.*

## Key Takeaway 1
*Explain the first major point.*

## Key Takeaway 2
*Explain the second major point.*

## Conclusion
*Summarize and provide a call to action.*
`;
      document.getElementById('blog-output').value = template;
  };

  document.getElementById('btn-gen-template').addEventListener('click', generate);
  document.getElementById('btn-copy-template').addEventListener('click', () => {
      navigator.clipboard.writeText(document.getElementById('blog-output').value);
      ui('toast', {text: 'Copied Markdown!'});
  });
}

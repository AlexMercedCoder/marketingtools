export function renderMetaTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12 m6">
        <article class="round">
            <header><h5>Meta Information</h5></header>
            <div class="field label border">
                <input type="text" id="meta-title">
                <label>Page Title</label>
            </div>
            <div class="field textarea label border">
                <textarea id="meta-desc" rows="3"></textarea>
                <label>Description</label>
                <span class="helper" id="desc-count">0/160</span>
            </div>
            <div class="field label border">
                <input type="url" id="meta-url">
                <label>Canonical URL</label>
            </div>
             <div class="field label border">
                <input type="url" id="meta-image">
                <label>OG Image URL</label>
            </div>
            
             <details>
                <summary>Advanced Robots</summary>
                <div class="grid">
                    <div class="s6">
                        <label class="checkbox">
                            <input type="checkbox" id="meta-noindex">
                            <span>No Index</span>
                        </label>
                    </div>
                    <div class="s6">
                        <label class="checkbox">
                            <input type="checkbox" id="meta-nofollow">
                            <span>No Follow</span>
                        </label>
                    </div>
                </div>
             </details>
        </article>

        <article class="round tertiary-container">
            <header><h5>Marketing Tip 💡</h5></header>
            <p>Keep titles under 60 characters and descriptions under 160 characters. This ensures they don't get truncated in search results, maximizing your CTR.</p>
        </article>
      </div>

      <div class="s12 m6">
        <article class="round secondary-container">
            <header><h5>Preview</h5></header>
            <h6>Google Search</h6>
            <div class="surface padding round">
                <div style="color: #1a0dab; font-size: 20px; cursor: pointer; text-decoration: hover:underline;" id="preview-google-title">Page Title</div>
                <div style="color: #006621; font-size: 14px;">https://example.com</div>
                <div style="color: #545454; font-size: 14px; line-height: 1.4;" id="preview-google-desc">This is the description of the page that will appear in search results...</div>
            </div>

            <h6 class="mt-2">Social Card</h6>
             <div class="surface round border" style="overflow: hidden; max-width: 400px;">
                <img src="https://placehold.co/600x315" id="preview-og-img" style="width: 100%; height: auto; display: block;">
                <div class="padding">
                    <b id="preview-og-title">Page Title</b>
                    <p class="small-text" id="preview-og-desc">Description goes here</p>
                    <small class="upper opacity">example.com</small>
                </div>
            </div>
        </article>
        
        <article class="round">
             <header><h5>Generated HTML</h5></header>
             <div class="field textarea border">
                <textarea id="meta-code" readonly rows="10"></textarea>
             </div>
             <div class="mt-2">
                 <button class="fill full-width" id="btn-copy-meta">
                    <i>content_copy</i> <span>Copy HTML</span>
                 </button>
             </div>
        </article>
      </div>
    </div>
  `;

  const getVal = (id) => document.getElementById(id).value;
  const setHtml = (id, html) => document.getElementById(id).innerText = html || '...';
  
  const update = () => {
      const title = getVal('meta-title');
      const desc = getVal('meta-desc');
      const url = getVal('meta-url');
      const image = getVal('meta-image');
      const noindex = document.getElementById('meta-noindex').checked;
      const nofollow = document.getElementById('meta-nofollow').checked;

      // Update Previews
      setHtml('preview-google-title', title);
      setHtml('preview-google-desc', desc);
      
      setHtml('preview-og-title', title);
      setHtml('preview-og-desc', desc);
      if(image) document.getElementById('preview-og-img').src = image;

      document.getElementById('desc-count').innerText = `${desc.length}/160`;

      // Generate Code
      let code = `<!-- SEO Meta Tags -->
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${image}">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="${url}">
<meta property="twitter:title" content="${title}">
<meta property="twitter:description" content="${desc}">
<meta property="twitter:image" content="${image}">`;

      if (noindex || nofollow) {
          const robots = [];
          if(noindex) robots.push('noindex');
          if(nofollow) robots.push('nofollow');
          code += `\n<meta name="robots" content="${robots.join(', ')}">`;
      }

      document.getElementById('meta-code').value = code;
  };

  ['meta-title', 'meta-desc', 'meta-url', 'meta-image', 'meta-noindex', 'meta-nofollow'].forEach(id => {
      document.getElementById(id).addEventListener('input', update);
      document.getElementById(id).addEventListener('change', update);
  });
  
  document.getElementById('btn-copy-meta').addEventListener('click', () => {
       navigator.clipboard.writeText(document.getElementById('meta-code').value);
       ui('toast', { text: 'Copied!' });
  });

  update();
}

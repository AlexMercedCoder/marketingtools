export function renderRobotsTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12 m6">
        <article class="round">
            <header><h5>Robots.txt Config</h5></header>
            
            <div class="field label border">
                <input type="text" id="robot-agent" value="*">
                <label>User Agent</label>
                <span class="helper">Use * for all bots, or 'Googlebot' for Google only.</span>
            </div>
            
            <div class="field textarea border label">
                <textarea id="robot-disallow" rows="4"></textarea>
                <label>Disallow Paths (one per line)</label>
                 <span class="helper">e.g. /admin/</span>
            </div>
             <div class="field textarea border label">
                <textarea id="robot-allow" rows="4"></textarea>
                <label>Allow Paths (one per line)</label>
            </div>
            
             <div class="field label border">
                <input type="url" id="robot-sitemap">
                <label>Sitemap URL</label>
            </div>


            <div class="mt-2">
                <button class="fill full-width" id="btn-gen-robots">Generate File</button>
            </div>
        </article>
        
        <article class="round tertiary-container">
            <header><h5>Marketing Tip 💡</h5></header>
            <p>Robots.txt tells bots where they CANNOT go. It does not prevent indexing 100%. Use <code>noindex</code> meta tags for that.</p>
        </article>
      </div>

      <div class="s12 m6">
        <article class="round">
            <header><h5>Output</h5></header>
            <div class="field textarea border">
                <textarea id="robot-output" rows="15" readonly class="code"></textarea>
            </div>
             <div style="padding: 1rem 0;">
                <button class="border full-width" id="btn-copy-robots">Copy Robots.txt</button>
             </div>
        </article>
      </div>
    </div>
  `;

  const generate = () => {
      const agent = document.getElementById('robot-agent').value || '*';
      const disallow = document.getElementById('robot-disallow').value.split('\n').filter(x => x.trim());
      const allow = document.getElementById('robot-allow').value.split('\n').filter(x => x.trim());
      const sitemap = document.getElementById('robot-sitemap').value;

      let txt = `User-agent: ${agent}\n`;
      
      disallow.forEach(path => {
          if(path) txt += `Disallow: ${path.trim()}\n`;
      });
      
      allow.forEach(path => {
          if(path) txt += `Allow: ${path.trim()}\n`;
      });

      if (sitemap) {
          txt += `\nSitemap: ${sitemap}`;
      }

      document.getElementById('robot-output').value = txt;
  };

  document.getElementById('btn-gen-robots').addEventListener('click', generate);
  document.getElementById('btn-copy-robots').addEventListener('click', () => {
      navigator.clipboard.writeText(document.getElementById('robot-output').value);
      ui('toast', {text: 'Copied!'});
  });
}

export function renderJsonTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12 m6">
        <article class="round">
            <header><h5>Schema Generator</h5></header>
            <div class="field label border">
                <select id="schema-type">
                    <option value="Article">Article</option>
                    <option value="Person">Person</option>
                    <option value="Organization">Organization</option>
                </select>
                <label>Schema Type</label>
            </div>
            
            <div id="schema-form"></div>
        </article>
        
        <article class="round tertiary-container">
            <header><h5>Marketing Tip 💡</h5></header>
            <p>Structured data helps search engines understand your content. Use "Person" for bios to get Knowledge Graph panels, and "Article" for blog posts to appear in top stories.</p>
        </article>
      </div>

      <div class="s12 m6">
        <article class="round code-container">
            <header><h5>JSON-LD Output</h5></header>
            <div class="field textarea border">
                <textarea id="json-code" readonly rows="15" style="font-family: monospace;"></textarea>
            </div>
            <div class="mt-2">
                <button class="fill full-width" id="btn-copy-json">
                    <i>content_copy</i> <span>Copy Script</span>
                </button>
            </div>
        </article>
        <article class="round warning" id="validation-note">
            <p>Always validate your JSON-LD with the <a href="https://search.google.com/test/rich-results" target="_blank">Rich Results Test</a>.</p>
        </article>
      </div>
    </div>
  `;

  const formContainer = document.getElementById('schema-form');
  const codeOutput = document.getElementById('json-code');
  const typeSelect = document.getElementById('schema-type');

  const schemas = {
      Article: [
          { id: 'headline', label: 'Headline', type: 'text' },
          { id: 'image', label: 'Image URL', type: 'url' },
          { id: 'author', label: 'Author Name', type: 'text' },
          { id: 'publisher', label: 'Publisher Name', type: 'text' },
          { id: 'datePublished', label: 'Date Published', type: 'date' },
      ],
      Person: [
          { id: 'name', label: 'Name', type: 'text' },
          { id: 'jobTitle', label: 'Job Title', type: 'text' },
          { id: 'url', label: 'Website URL', type: 'url' },
          { id: 'sameAs', label: 'Social Profiles (comma separated)', type: 'text' },
      ],
      Organization: [
          { id: 'name', label: 'Organization Name', type: 'text' },
          { id: 'url', label: 'Website URL', type: 'url' },
          { id: 'logo', label: 'Logo URL', type: 'url' },
          { id: 'contactPoint', label: 'Contact Phone', type: 'tel' },
      ]
  };

  const renderForm = () => {
      const type = typeSelect.value;
      const fields = schemas[type];
      
      formContainer.innerHTML = fields.map(f => `
        <div class="field label border">
            <input type="${f.type}" id="f-${f.id}" data-key="${f.id}">
            <label>${f.label}</label>
        </div>
      `).join('');
      
      formContainer.querySelectorAll('input').forEach(input => {
          input.addEventListener('input', updateJson);
      });
      updateJson();
  };

  const updateJson = () => {
      const type = typeSelect.value;
      const data = {
          "@context": "https://schema.org",
          "@type": type
      };

      formContainer.querySelectorAll('input').forEach(input => {
          const key = input.dataset.key;
          let val = input.value;
          
          if(key === 'sameAs' && val) {
              val = val.split(',').map(s => s.trim());
          }
          
          if(val) data[key] = val;
      });

      codeOutput.value = `<script type="application/ld-json">\n${JSON.stringify(data, null, 2)}\n<\/script>`;
  };

  typeSelect.addEventListener('change', renderForm);
  
  document.getElementById('btn-copy-json').addEventListener('click', () => {
      navigator.clipboard.writeText(codeOutput.value);
      ui('toast', { text: 'Copied JSON!' });
  });

  renderForm();
}

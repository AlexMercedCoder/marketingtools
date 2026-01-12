import { StorageService } from '../../services/storage.js';

export function renderUTMTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12 m12 l5">
        <article class="round">
            <header>
                <h5>UTM Parameters</h5>
            </header>
            <div class="field label border">
                <input type="url" id="utm-base" value="https://">
                <label>Base URL</label>
            </div>
            <div class="field label border">
                <input type="text" id="utm-source" list="source-list">
                <label>Source (utm_source)</label>
                <span class="helper">e.g. google, newsletter, linkedin</span>
                <datalist id="source-list">
                    <option value="google"></option>
                    <option value="linkedin"></option>
                    <option value="twitter"></option>
                    <option value="newsletter"></option>
                </datalist>
            </div>
             <div class="field label border">
                <input type="text" id="utm-medium" list="medium-list">
                <label>Medium (utm_medium)</label>
                <span class="helper">e.g. cpc, banner, email</span>
                <datalist id="medium-list">
                    <option value="cpc"></option>
                    <option value="social"></option>
                    <option value="email"></option>
                </datalist>
            </div>
             <div class="field label border">
                <input type="text" id="utm-campaign">
                <label>Campaign (utm_campaign)</label>
                 <span class="helper">e.g. spring_sale, webinar_launch</span>
            </div>
             <div class="field label border">
                <input type="text" id="utm-content">
                <label>Content (utm_content)</label>
            </div>
            <div class="field label border">
                <input type="text" id="utm-term">
                <label>Term (utm_term)</label>
            </div>

            <div class="row">
                <button class="border" id="btn-save-preset">
                    <i>save</i>
                    <span>Save Preset</span>
                </button>
                <button class="border" id="btn-load-preset">
                    <i>folder_open</i>
                    <span>Load Preset</span>
                </button>
            </div>
        </article>
        
        <article class="round tertiary-container">
            <header><h5>Marketing Tip 💡</h5></header>
            <p>Consistency is key! Use lowercase for all UTM parameters to avoid split data in Google Analytics (e.g., 'Email' and 'email' are seen as different mediums).</p>
        </article>
      </div>

      <div class="s12 m12 l7">
        <article class="round primary-container">
            <header><h5>Generated URL</h5></header>
            <div class="field textarea border label">
                <textarea id="utm-result" readonly rows="4"></textarea>
                <label>Result</label>
            </div>
            <nav>
                <button class="fill" id="btn-copy">
                    <i>content_copy</i>
                    <span>Copy to Clipboard</span>
                </button>
                <button class="border" id="btn-open">
                    <i>open_in_new</i>
                    <span>Test Link</span>
                </button>
            </nav>
        </article>
        
        <article class="round" id="preset-list" style="display:none;">
            <header><h5>Saved Presets</h5></header>
            <div id="preset-items"></div>
        </article>
      </div>
    </div>
  `;

  const inputs = ['utm-base', 'utm-source', 'utm-medium', 'utm-campaign', 'utm-content', 'utm-term'];
  const getVal = (id) => document.getElementById(id).value.trim();

  const buildURL = () => {
      try {
        const base = getVal('utm-base');
        if (!base) return '';
        
        const url = new URL(base);
        if (getVal('utm-source')) url.searchParams.set('utm_source', getVal('utm-source'));
        if (getVal('utm-medium')) url.searchParams.set('utm_medium', getVal('utm-medium'));
        if (getVal('utm-campaign')) url.searchParams.set('utm_campaign', getVal('utm-campaign'));
        if (getVal('utm-content')) url.searchParams.set('utm_content', getVal('utm-content'));
        if (getVal('utm-term')) url.searchParams.set('utm_term', getVal('utm-term'));
        
        return url.toString();
      } catch (e) {
          return "Invalid Base URL";
      }
  };

  const updateResult = () => {
      document.getElementById('utm-result').value = buildURL();
  };

  inputs.forEach(id => {
      document.getElementById(id).addEventListener('input', updateResult);
  });

  const copyToClipboard = async () => {
      const text = document.getElementById('utm-result').value;
      if(text && text !== "Invalid Base URL") {
        await navigator.clipboard.writeText(text);
        ui('toast', { text: 'Copied to clipboard!' }); // Beer CSS Toast
      }
  };

  document.getElementById('btn-copy').addEventListener('click', copyToClipboard);
  document.getElementById('btn-open').addEventListener('click', () => {
      const text = document.getElementById('utm-result').value;
       if(text && text !== "Invalid Base URL") window.open(text, '_blank');
  });

  // Preset Logic
  const presetContainer = document.getElementById('preset-list');
  const presetItems = document.getElementById('preset-items');

  const loadPresets = async () => {
      const presets = await StorageService.getAll('utm_presets');
      if (presets.length > 0) {
          presetContainer.style.display = 'block';
          presetItems.innerHTML = presets.map(p => `
            <div class="row align-center">
                <div class="max"><b>${p.name}</b> <small>${p.campaign}</small></div>
                <button class="circle small border load-btn" data-name="${p.name}"><i>play_arrow</i></button>
                <button class="circle small border error delete-btn" data-name="${p.name}"><i>delete</i></button>
            </div>
            <div class="divider"></div>
          `).join('');

        document.querySelectorAll('.load-btn').forEach(b => {
            b.addEventListener('click', async (e) => {
                 const name = e.currentTarget.dataset.name;
                 const p = presets.find(x => x.name === name);
                 if(p) {
                     document.getElementById('utm-source').value = p.source;
                     document.getElementById('utm-medium').value = p.medium;
                     document.getElementById('utm-campaign').value = p.campaign;
                     document.getElementById('utm-content').value = p.content;
                     updateResult();
                 }
            });
        });
        
        document.querySelectorAll('.delete-btn').forEach(b => {
             b.addEventListener('click', async (e) => {
                 const name = e.currentTarget.dataset.name;
                 await StorageService.delete('utm_presets', name);
                 loadPresets();
            });
        });

      } else {
          presetContainer.style.display = 'none';
      }
  };

  document.getElementById('btn-save-preset').addEventListener('click', async () => {
      const name = prompt("Enter a name for this preset:");
      if (name) {
          await StorageService.save('utm_presets', {
              name,
              source: getVal('utm-source'),
              medium: getVal('utm-medium'),
              campaign: getVal('utm-campaign'),
              content: getVal('utm-content')
          });
          loadPresets();
          ui('toast', {text: 'Preset saved'});
      }
  });

  document.getElementById('btn-load-preset').addEventListener('click', loadPresets);
  loadPresets(); // Init load
}

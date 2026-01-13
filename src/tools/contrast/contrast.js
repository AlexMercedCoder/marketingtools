export function renderContrastTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12 m5">
        <article class="round">
            <header><h5>Colors</h5></header>
            <div class="field label border">
                <input type="color" id="color-fg" value="#ffffff">
                <label>Text Color</label>
            </div>
             <div class="field label border">
                <input type="text" id="hex-fg" value="#ffffff">
                <label>Hex Code</label>
            </div>
            
            <div class="divider"></div>
            
             <div class="field label border">
                <input type="color" id="color-bg" value="#6200ee">
                <label>Background Color</label>
            </div>
             <div class="field label border">
                <input type="text" id="hex-bg" value="#6200ee">
                <label>Hex Code</label>
            </div>
        </article>
      </div>

      <div class="s12 m7">
        <article class="round" id="contrast-preview-card" style="background-color: #6200ee; color: #ffffff; transition: all 0.2s;">
            <div class="center-align padding">
                <h2 id="contrast-ratio">4.5:1</h2>
                <p>Contrast Ratio</p>
            </div>
            
            <div class="grid">
                <div class="s6">
                    <div class="surface round padding" style="color: black !important; background: white !important;">
                        <h6 class="center-align">AA Normal</h6>
                        <div class="center-align" id="badge-aa-norm">Pass</div>
                    </div>
                </div>
                 <div class="s6">
                    <div class="surface round padding" style="color: black !important; background: white !important;">
                        <h6 class="center-align">AA Large</h6>
                         <div class="center-align" id="badge-aa-large">Pass</div>
                    </div>
                </div>
                 <div class="s6">
                    <div class="surface round padding" style="color: black !important; background: white !important;">
                        <h6 class="center-align">AAA Normal</h6>
                         <div class="center-align" id="badge-aaa-norm">Fail</div>
                    </div>
                </div>
                 <div class="s6">
                    <div class="surface round padding" style="color: black !important; background: white !important;">
                        <h6 class="center-align">AAA Large</h6>
                         <div class="center-align" id="badge-aaa-large">Pass</div>
                    </div>
                </div>
            </div>
            
            <div class="medium-padding">
                 <h5>Preview Text</h5>
                 <p>This is how your text looks clearly against the background. Good contrast is essential for accessibility.</p>
                 <small>Small text example.</small>
            </div>
        </article>
      </div>
    </div>
  `;

  // Relative Luminance Helper
  function getLuminance(hex) {
    const rgb = parseInt(hex.slice(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >>  8) & 0xff;
    const b = (rgb >>  0) & 0xff;

    const [lr, lg, lb] = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
  }

  function getContrast(hex1, hex2) {
      const lum1 = getLuminance(hex1);
      const lum2 = getLuminance(hex2);
      const brightest = Math.max(lum1, lum2);
      const darkest = Math.min(lum1, lum2);
      return (brightest + 0.05) / (darkest + 0.05);
  }

  const update = (source) => {
      let fg, bg;
      
      // Sync Input/Text fields
      if (source === 'picker') {
          fg = document.getElementById('color-fg').value;
          bg = document.getElementById('color-bg').value;
          document.getElementById('hex-fg').value = fg;
          document.getElementById('hex-bg').value = bg;
      } else {
          fg = document.getElementById('hex-fg').value;
          bg = document.getElementById('hex-bg').value;
          // Simple validation
          if (/^#[0-9A-F]{6}$/i.test(fg)) document.getElementById('color-fg').value = fg;
          if (/^#[0-9A-F]{6}$/i.test(bg)) document.getElementById('color-bg').value = bg;
      }

      // Update Preview styles
      const card = document.getElementById('contrast-preview-card');
      card.style.backgroundColor = bg;
      card.style.color = fg;

      // Calculate Ratio
      let ratio = 1;
      try {
        ratio = getContrast(fg, bg);
      } catch(e) {}
      
      const ratioDisplay = Math.floor(ratio * 100) / 100;
      document.getElementById('contrast-ratio').innerText = `${ratioDisplay}:1`;

      // Check WCAG
      const check = (elId, pass) => {
          const el = document.getElementById(elId);
          el.innerText = pass ? 'PASS' : 'FAIL';
          el.style.color = pass ? 'green' : 'red';
          el.style.fontWeight = 'bold';
      };

      // AA: 4.5 normal, 3.0 large
      // AAA: 7.0 normal, 4.5 large
      check('badge-aa-norm', ratio >= 4.5);
      check('badge-aa-large', ratio >= 3.0);
      check('badge-aaa-norm', ratio >= 7.0);
      check('badge-aaa-large', ratio >= 4.5);
  };

  ['color-fg', 'color-bg'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => update('picker'));
  });
  
  ['hex-fg', 'hex-bg'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => update('text'));
  });
}

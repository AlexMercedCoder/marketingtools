import QRCodeStyling from 'qr-code-styling';

export function renderQRTool(container) {
  container.innerHTML = `
    
      <div class="grid">
        <div class="s12 m6 l4">
            <article class="round">
            <header>
                <h5>QR Config</h5>
            </header>
          <div class="field label border">
            <input type="text" id="qr-url" value="https://example.com">
            <label>Target URL</label>
          </div>
          
          <div class="field label border">
            <input type="text" id="qr-logo" placeholder=" ">
            <label>Logo URL (Optional)</label>
            <span class="helper">Use a public URL for the logo image</span>
          </div>

          <div class="row">
            <div class="s6">
               <label>Dots Color</label>
               <input type="color" id="qr-color-dots" value="#6200ee">
            </div>
            <div class="s6">
               <label>Background</label>
               <input type="color" id="qr-color-bg" value="#ffffff">
            </div>
          </div>
            
          <details>
             <summary>Advanced Shape Options</summary>
             <div class="field label border mt-2">
                <select id="qr-dots-type">
                    <option value="square">Square</option>
                    <option value="dots">Dots</option>
                    <option value="rounded">Rounded</option>
                    <option value="extra-rounded">Extra Rounded</option>
                    <option value="classy">Classy</option>
                    <option value="classy-rounded">Classy Rounded</option>
                </select>
                <label>Dots Style</label>
             </div>
             <div class="field label border">
                <select id="qr-corner-type">
                    <option value="square">Square</option>
                    <option value="dot">Dot</option>
                    <option value="extra-rounded">Extra Rounded</option>
                </select>
                <label>Corner Style</label>
             </div>
          </details>

          <div class="mt-2">
              <button class="fill active full-width" id="btn-generate">
                <i>refresh</i>
                <span>Refresh QR</span>
              </button>
          </div>
          </article>
          
          <article class="round tertiary-container">
            <header><h5>Marketing Tip 💡</h5></header>
            <p>Always test your QR codes before printing! Ensure high contrast (dark foreground, light background) for best scan rates.</p>
          </article>
        </div>

        <div class="s12 m6 l8 center-align">
          <article class="round">
            <div id="qr-canvas-container" class="padding surface-container-low round" style="overflow-x: auto; display: flex; justify-content: center;"></div>
            <nav class="center-align mt-2">
                <button class="border" id="btn-dl-png">
                    <i>download</i>
                    <span>PNG</span>
                </button>
                <button class="border" id="btn-dl-svg">
                    <i>download</i>
                    <span>SVG</span>
                </button>
            </nav>
          </article>
        </div>
      </div>
  `;

  // Init QR
  const qrCode = new QRCodeStyling({
    width: 300,
    height: 300,
    type: "svg",
    data: "https://example.com",
    image: "",
    dotsOptions: {
      color: "#6200ee",
      type: "square"
    },
    backgroundOptions: {
      color: "#ffffff",
    },
    imageOptions: {
      crossOrigin: "anonymous",
      margin: 10
    }
  });

  const canvasContainer = document.getElementById('qr-canvas-container');
  qrCode.append(canvasContainer);

  const getVal = (id) => document.getElementById(id).value;

  const updateQR = () => {
    qrCode.update({
      data: getVal('qr-url'),
      image: getVal('qr-logo'),
      dotsOptions: {
        color: getVal('qr-color-dots'),
        type: getVal('qr-dots-type')
      },
      cornersSquareOptions: {
          type: getVal('qr-corner-type')
      },
      backgroundOptions: {
        color: getVal('qr-color-bg')
      }
    });
  };

  document.getElementById('btn-generate').addEventListener('click', updateQR);
  
  // Real-time updates for colors/selects
  ['qr-color-dots', 'qr-color-bg', 'qr-dots-type', 'qr-corner-type'].forEach(id => {
      document.getElementById(id).addEventListener('change', updateQR);
  });

  document.getElementById('btn-dl-png').addEventListener('click', () => qrCode.download({ name: "qr-code", extension: "png" }));
  document.getElementById('btn-dl-svg').addEventListener('click', () => qrCode.download({ name: "qr-code", extension: "svg" }));
}

import Tesseract from 'tesseract.js';

export function renderOcrTool(container) {
  container.innerHTML = `
    <div class="grid">
        <div class="s12 l5">
            <article class="round">
                <header><h5>1. Upload Image</h5></header>
                <div class="field label border">
                    <input type="file" id="ocr-input" accept="image/*">
                    <input type="text">
                    <label>Select Image</label>
                </div>
                
                <div class="center-align">
                    <img id="ocr-preview" style="max-width: 100%; max-height: 300px; display: none; border-radius: 8px;">
                </div>
                
                <div class="space"></div>
                <div id="ocr-progress-container" style="display: none;">
                    <progress id="ocr-progress" value="0" max="100"></progress>
                    <p class="center-align" id="ocr-status">Initializing...</p>
                </div>

                <div class="space"></div>
                <button id="btn-scan" class="fill" disabled>
                    <i>document_scanner</i> Start Scan
                </button>
            </article>
        </div>
        
        <div class="s12 l7">
            <article class="round secondary-container">
                <header><h5>2. Extracted Text</h5></header>
                <div class="field textarea border">
                    <textarea id="ocr-result" rows="15" placeholder="Text will appear here..."></textarea>
                </div>
                <nav>
                    <button id="btn-copy">
                        <i>content_copy</i> Copy
                    </button>
                    <button id="btn-dl-text">
                        <i>download</i> Save .txt
                    </button>
                </nav>
            </article>
        </div>
    </div>
  `;

  let ocrFile = null;

  document.getElementById('ocr-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if(file) {
          ocrFile = file;
          const url = URL.createObjectURL(file);
          const img = document.getElementById('ocr-preview');
          img.src = url;
          img.style.display = 'inline-block';
          document.getElementById('btn-scan').disabled = false;
      }
  });

  document.getElementById('btn-scan').addEventListener('click', () => {
      if(!ocrFile) return;

      const btn = document.getElementById('btn-scan');
      const progressContainer = document.getElementById('ocr-progress-container');
      const progress = document.getElementById('ocr-progress');
      const status = document.getElementById('ocr-status');
      const resultArea = document.getElementById('ocr-result');

      btn.disabled = true;
      progressContainer.style.display = 'block';
      resultArea.value = '';

      Tesseract.recognize(
        ocrFile,
        'eng',
        {
          logger: m => {
              if(m.status === 'recognizing text') {
                  progress.value = m.progress * 100;
                  status.innerText = `Scanning: ${Math.round(m.progress * 100)}%`;
              } else {
                  status.innerText = m.status;
              }
          }
        }
      ).then(({ data: { text } }) => {
          resultArea.value = text;
          btn.disabled = false;
          progressContainer.style.display = 'none';
          ui('toast', {text: 'Scan Complete!'});
      }).catch(err => {
          console.error(err);
          status.innerText = 'Error scanning image.';
          btn.disabled = false;
      });
  });

  document.getElementById('btn-copy').addEventListener('click', () => {
      const text = document.getElementById('ocr-result').value;
      if(!text) return;
      navigator.clipboard.writeText(text);
      ui('toast', {text: 'Copied to clipboard'});
  });

  document.getElementById('btn-dl-text').addEventListener('click', () => {
      const text = document.getElementById('ocr-result').value;
      if(!text) return;
      const blob = new Blob([text], {type: 'text/plain'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'extracted-text.txt';
      a.click();
  });
}

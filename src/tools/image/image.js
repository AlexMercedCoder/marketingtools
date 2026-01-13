export function renderImageTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12">
        <article class="round dashed center-align" id="dropzone" style="cursor: pointer; min-height: 150px; display: flex; flex-direction: column; justify-content: center;">
            <i class="extra">cloud_upload</i>
            <h5>Click or Drag Image Here</h5>
            <input type="file" id="file-input" accept="image/*" style="display: none;">
        </article>
      </div>
      
      <div class="s12" id="editor-area" style="display: none;">
        <div class="grid">
             <div class="s12 m4">
                <article class="round">
                    <header><h5>Settings</h5></header>
                    <div class="field label border">
                        <input type="number" id="img-width" placeholder="Original">
                        <label>Max Width (px)</label>
                    </div>
                     <div class="field label border">
                        <input type="number" id="img-quality" min="0.1" max="1.0" step="0.1" value="0.8">
                        <label>Quality (0.1 - 1.0)</label>
                    </div>
                     <div class="mt-2">
                        <button class="fill full-width" id="btn-process">Process Image</button>
                    </div>
                </article>
             </div>
             
             <div class="s12 m8">
                <article class="round secondary-container">
                    <header><h5>Result</h5></header>
                     <p id="size-report"></p>
                    <div class="center-align scroll">
                        <img id="img-preview" style="max-width: 100%; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
                    </div>
                    <div class="center-align mt-2">
                         <a id="btn-download" class="button fill" download="optimized.webp" style="display: none;">
                            <i class="tiny">download</i> Download WebP
                         </a>
                    </div>
                </article>
             </div>
        </div>
      </div>
    </div>
  `;

  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('file-input');
  let originalFile = null;
  let originalImage = null;

  // Handlers
  dropzone.addEventListener('click', () => fileInput.click());
  
  dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('primary-container');
  });
  
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('primary-container'));
  
  dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('primary-container');
      if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
  });

  fileInput.addEventListener('change', (e) => {
      if (e.target.files.length) handleFile(e.target.files[0]);
  });

  function handleFile(file) {
      if (!file.type.startsWith('image/')) {
          ui('toast', {text: 'Please upload an image.'});
          return;
      }
      originalFile = file;
      
      const reader = new FileReader();
      reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
              originalImage = img;
              document.getElementById('img-width').value = img.width;
              document.getElementById('editor-area').style.display = 'block';
              process(); // Auto process first time
          };
          img.src = e.target.result;
      };
      reader.readAsDataURL(file);
  }

  function process() {
      if (!originalImage) return;
      
      const maxWidth = parseInt(document.getElementById('img-width').value) || originalImage.width;
      const quality = parseFloat(document.getElementById('img-quality').value) || 0.8;
      
      // Calculate dims
      let w = originalImage.width;
      let h = originalImage.height;
      if (w > maxWidth) {
          h = Math.round(h * (maxWidth / w));
          w = maxWidth;
      }

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(originalImage, 0, 0, w, h);

      // Export WebP
      const dataUrl = canvas.toDataURL('image/webp', quality);
      
      const preview = document.getElementById('img-preview');
      preview.src = dataUrl;
      
      const dlBtn = document.getElementById('btn-download');
      dlBtn.href = dataUrl;
      dlBtn.style.display = 'inline-flex';

      // Estimate Size Reduction (rough)
      const head = 'data:image/webp;base64,';
      const sizeBytes = Math.round((dataUrl.length - head.length) * 3 / 4);
      const kBytes = (sizeBytes / 1024).toFixed(1);
      
      const origKb = (originalFile.size / 1024).toFixed(1);
      const savings = Math.round((1 - (sizeBytes/originalFile.size)) * 100);
      
      document.getElementById('size-report').innerHTML = 
        `Original: <b>${origKb}KB</b> ➝ Optimized: <b>${kBytes}KB</b> <span class="badge ${savings > 0 ? 'green' : 'orange'}">${savings > 0 ? '-' : '+'}${Math.abs(savings)}%</span>`;
  }

  document.getElementById('btn-process').addEventListener('click', process);
}

import * as pdfjsLib from 'pdfjs-dist';
import JSZip from 'jszip';

// Vite Worker Config
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

export function renderPdfImgTool(container) {
  container.innerHTML = `
    <div class="grid">
        <div class="s12 l4">
            <article class="round">
                <header><h5>1. Upload PDF</h5></header>
                <div class="field label border">
                    <input type="file" id="pdf-input" accept="application/pdf">
                    <input type="text">
                    <label>Select PDF</label>
                </div>
                <div id="pdf-info" style="display:none" class="small-text">
                    <i class="tiny">description</i> <span id="pdf-page-count">0 pages</span>
                </div>
            </article>

            <article class="round secondary-container center-align">
                 <header><h5>3. Download</h5></header>
                 <button id="btn-dl-all-img" class="fill" disabled>
                    <i>archive</i> Download All (ZIP)
                 </button>
            </article>
        </div>
        
        <div class="s12 l8">
            <article class="round">
                <header><h5>2. Preview Pages</h5></header>
                <div id="pdf-preview-grid" class="grid">
                    <div class="s12 center-align muted-text">Upload a PDF to see pages here.</div>
                </div>
            </article>
        </div>
    </div>
  `;

  let currentPdf = null;

  document.getElementById('pdf-input').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if(!file) return;

      const grid = document.getElementById('pdf-preview-grid');
      grid.innerHTML = '<div class="s12 center-align"><progress class="circle"></progress><p>Rendering pages...</p></div>';
      document.getElementById('btn-dl-all-img').disabled = true;

      try {
          const arrayBuffer = await file.arrayBuffer();
          currentPdf = await pdfjsLib.getDocument(arrayBuffer).promise;
          
          document.getElementById('pdf-info').style.display = 'block';
          document.getElementById('pdf-page-count').innerText = `${currentPdf.numPages} pages`;

          renderPages(currentPdf);

      } catch(err) {
          console.error(err);
          grid.innerHTML = `<div class="s12 error-text">Error loading PDF: ${err.message}</div>`;
      }
  });

  async function renderPages(pdf) {
      const grid = document.getElementById('pdf-preview-grid');
      grid.innerHTML = '';
      const zip = new JSZip();

      for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const scale = 1.5; // High res
          const viewport = page.getViewport({ scale });

          // Canvas for rendering
          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          canvas.height = viewport.height;
          canvas.width = viewport.width;

          await page.render({ canvasContext: context, viewport }).promise;

          // Create Blob for Image
          const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.8));
          zip.file(`page_${i}.jpg`, blob);
          
          // Display in Grid (Thumb)
          const thumbUrl = URL.createObjectURL(blob);
          
          const item = document.createElement('div');
          item.className = 's6 m4 l3 center-align';
          item.innerHTML = `
            <div class="round border" style="overflow: hidden;">
                <img src="${thumbUrl}" style="width: 100%; display: block;" loading="lazy">
            </div>
            <a class="small-text button transparent circle" href="${thumbUrl}" download="page_${i}.jpg">
                <i>download</i> Page ${i}
            </a>
          `;
          grid.appendChild(item);
      }

      // Enable Zip Download
      const btnAll = document.getElementById('btn-dl-all-img');
      btnAll.disabled = false;
      btnAll.onclick = async () => {
          btnAll.innerText = "Zipping...";
          const content = await zip.generateAsync({type:"blob"});
          const url = URL.createObjectURL(content);
          const a = document.createElement('a');
          a.href = url;
          a.download = "pdf_images.zip";
          a.click();
          btnAll.innerHTML = "<i>archive</i> Download All (ZIP)";
      };
      
      ui('toast', {text: 'PDF Rendered!'});
  }
}

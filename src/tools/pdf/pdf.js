import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';

export function renderPdfTool(container) {
  container.innerHTML = `
    <div class="tabs">
        <a data-ui="#tab-merge" class="active">Merge</a>
        <a data-ui="#tab-split">Split</a>
        <a data-ui="#tab-img">Images to PDF</a>
    </div>

    <!-- MERGE TOOL -->
    <div id="tab-merge" class="page active relative">
        <div class="grid">
            <div class="s12 l6">
                <article class="round">
                    <header><h5>1. Select PDFs</h5></header>
                    <p>Select multiple files to combine them.</p>
                    <div class="field label border">
                        <input type="file" id="merge-input" accept="application/pdf" multiple>
                        <input type="text">
                        <label>Choose Files</label>
                    </div>
                    <ul id="merge-list" class="list"></ul>
                </article>
            </div>
            <div class="s12 l6">
                <article class="round secondary-container center-align">
                    <header><h5>2. Merge & Download</h5></header>
                    <i class="extra">library_add</i>
                    <div class="space"></div>
                    <button id="btn-merge" class="fill">Merge PDFs</button>
                    <div class="space"></div>
                    <a id="dl-merge" class="button" style="display:none" download="merged.pdf">Download Result</a>
                </article>
            </div>
        </div>
    </div>

    <!-- SPLIT TOOL -->
    <div id="tab-split" class="page">
         <div class="grid">
            <div class="s12 l6">
                <article class="round">
                    <header><h5>1. Select PDF</h5></header>
                     <div class="field label border">
                        <input type="file" id="split-input" accept="application/pdf">
                        <input type="text">
                        <label>Choose File</label>
                    </div>
                </article>
            </div>
             <div class="s12 l6">
                <article class="round secondary-container center-align">
                    <header><h5>2. Split & Zip</h5></header>
                    <i class="extra">content_cut</i>
                    <p>Extracts every page as a separate PDF.</p>
                    <div class="space"></div>
                    <button id="btn-split" class="fill">Split All Pages</button>
                     <div class="space"></div>
                     <p id="split-status"></p>
                </article>
            </div>
        </div>
    </div>

    <!-- IMG TO PDF TOOL -->
    <div id="tab-img" class="page">
         <div class="grid">
            <div class="s12 l6">
                <article class="round">
                    <header><h5>1. Select Images</h5></header>
                    <p>JPG or PNG files supported.</p>
                     <div class="field label border">
                        <input type="file" id="img-input" accept="image/png, image/jpeg" multiple>
                        <input type="text">
                        <label>Choose Images</label>
                    </div>
                     <ul id="img-list" class="list"></ul>
                </article>
            </div>
             <div class="s12 l6">
                <article class="round secondary-container center-align">
                    <header><h5>2. Convert</h5></header>
                    <i class="extra">image</i>
                    <div class="space"></div>
                    <button id="btn-img-pdf" class="fill">Create PDF</button>
                     <div class="space"></div>
                    <a id="dl-img-pdf" class="button" style="display:none" download="images.pdf">Download PDF</a>
                </article>
            </div>
        </div>
    </div>
  `;

  // --- MERGE LOGIC ---
  let mergeFiles = [];
  const mergeInput = document.getElementById('merge-input');
  
  mergeInput.addEventListener('change', (e) => {
      mergeFiles = Array.from(e.target.files);
      renderMergeList();
  });

  function renderMergeList() {
      const ul = document.getElementById('merge-list');
      ul.innerHTML = '';
      mergeFiles.forEach((f, i) => {
          ul.innerHTML += `
            <li class="row">
                <i class="tiny">description</i>
                <div class="max">${f.name}</div>
                <small>${(f.size/1024/1024).toFixed(2)} MB</small>
            </li>`;
      });
  }

  document.getElementById('btn-merge').addEventListener('click', async () => {
      if(mergeFiles.length < 2) {
          ui('toast', {text: 'Please select at least 2 PDF files.'});
          return;
      }

      try {
          const mergedPdf = await PDFDocument.create();
          for (const file of mergeFiles) {
              const arrayBuffer = await file.arrayBuffer();
              const pdf = await PDFDocument.load(arrayBuffer);
              const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
              copiedPages.forEach((page) => mergedPdf.addPage(page));
          }
          
          const pdfBytes = await mergedPdf.save();
          const blob = new Blob([pdfBytes], { type: 'application/pdf' });
          const url = URL.createObjectURL(blob);
          
          const dl = document.getElementById('dl-merge');
          dl.href = url;
          dl.style.display = 'inline-flex';
          ui('toast', {text: 'PDF Merged Successfully!'});

      } catch(e) {
          console.error(e);
          ui('toast', {text: 'Error merging PDFs. Check console.'});
      }
  });

  // --- SPLIT LOGIC ---
  document.getElementById('btn-split').addEventListener('click', async () => {
      const file = document.getElementById('split-input').files[0];
      if(!file) {
          ui('toast', {text: 'Please select a PDF file.'});
          return;
      }
      
      const status = document.getElementById('split-status');
      status.innerText = 'Processing...';

      try {
          const zip = new JSZip();
          const arrayBuffer = await file.arrayBuffer();
          const srcDoc = await PDFDocument.load(arrayBuffer);
          const pageCount = srcDoc.getPageCount();

          for(let i=0; i < pageCount; i++) {
              const newDoc = await PDFDocument.create();
              const [copiedPage] = await newDoc.copyPages(srcDoc, [i]);
              newDoc.addPage(copiedPage);
              const pdfBytes = await newDoc.save();
              zip.file(`page_${i+1}.pdf`, pdfBytes);
          }
          
          const content = await zip.generateAsync({type:"blob"});
          const url = URL.createObjectURL(content);
          
          const a = document.createElement('a');
          a.href = url;
          a.download = "split_pages.zip";
          a.click();
          
          status.innerText = `Done! Split ${pageCount} pages.`;

      } catch(e) {
          console.error(e);
          status.innerText = 'Error splitting PDF.';
      }
  });

  // --- IMG TO PDF LOGIC ---
  let imgFiles = [];
  document.getElementById('img-input').addEventListener('change', (e) => {
      imgFiles = Array.from(e.target.files);
      const ul = document.getElementById('img-list');
      ul.innerHTML = '';
      imgFiles.forEach(f => {
           ul.innerHTML += `<li class="row"><i class="tiny">image</i><div class="max">${f.name}</div></li>`;
      });
  });

  document.getElementById('btn-img-pdf').addEventListener('click', async () => {
      if(imgFiles.length === 0) return ui('toast', {text: 'Select images first.'});
      
      try {
          const pdfDoc = await PDFDocument.create();
          
          for(const file of imgFiles) {
              const buffer = await file.arrayBuffer();
              let img;
              if (file.type === 'image/jpeg') img = await pdfDoc.embedJpg(buffer);
              else if (file.type === 'image/png') img = await pdfDoc.embedPng(buffer);
              else continue;

              const page = pdfDoc.addPage([img.width, img.height]);
              page.drawImage(img, {
                  x: 0,
                  y: 0,
                  width: img.width,
                  height: img.height,
              });
          }

          const pdfBytes = await pdfDoc.save();
          const blob = new Blob([pdfBytes], { type: 'application/pdf' });
          const url = URL.createObjectURL(blob);
          
          const dl = document.getElementById('dl-img-pdf');
          dl.href = url;
          dl.style.display = 'inline-flex';
          ui('toast', {text: 'PDF Created!'});

      } catch (e) {
          console.error(e);
          ui('toast', {text: 'Error creating PDF.'});
      }
  });
}

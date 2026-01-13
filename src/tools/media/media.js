export function renderMediaTool(container) {
  container.innerHTML = `
    <div class="tabs">
        <a data-ui="#tab-editor" class="active">Photo Editor</a>
        <a data-ui="#tab-social">Social Card / Meme</a>
        <a data-ui="#tab-video">Music Video</a>
    </div>

    <!-- PHOTO EDITOR -->
    <div id="tab-editor" class="page active relative">
        <div class="grid">
            <div class="s12 l4">
                <article class="round">
                    <header><h5>1. Adjustments</h5></header>
                    
                    <div class="field label border">
                        <input type="file" id="edit-input" accept="image/*">
                        <input type="text">
                        <label>Upload Image</label>
                    </div>

                    <div class="field middle-align">
                        <nav class="max">
                            <h6>Brightness</h6>
                        </nav>
                        <input type="range" id="filter-bright" min="0" max="200" value="100">
                        <label>100%</label>
                    </div>
                    
                    <div class="field middle-align">
                        <nav class="max">
                            <h6>Contrast</h6>
                        </nav>
                        <input type="range" id="filter-contrast" min="0" max="200" value="100">
                        <label>100%</label>
                    </div>

                    <div class="field middle-align">
                        <nav class="max">
                            <h6>Saturation</h6>
                        </nav>
                        <input type="range" id="filter-saturate" min="0" max="200" value="100">
                        <label>100%</label>
                    </div>

                    <div class="field middle-align">
                         <nav class="max">
                            <h6>Grayscale</h6>
                        </nav>
                        <input type="range" id="filter-gray" min="0" max="100" value="0">
                        <label>0%</label>
                    </div>

                     <div class="field middle-align">
                         <nav class="max">
                            <h6>Sepia</h6>
                        </nav>
                        <input type="range" id="filter-sepia" min="0" max="100" value="0">
                        <label>0%</label>
                    </div>
                    
                    <div class="row">
                        <button class="border fill" id="btn-reset-filters">Reset</button>
                    </div>
                </article>
            </div>
            
            <div class="s12 l8">
                <article class="round secondary-container center-align">
                    <header><h5>2. Preview & Export</h5></header>
                    
                    <div class="scroll" style="max-height: 500px; overflow: auto;">
                        <img id="edit-preview" style="max-width: 100%; transition: filter 0.2s;">
                    </div>
                    
                    <div class="space"></div>
                    
                    <button id="btn-dl-edit" class="fill">
                        <i>download</i> Download Image
                    </button>
                </article>
            </div>
        </div>
    </div>

    <!-- SOCIAL CARD / MEME -->
    <div id="tab-social" class="page">
         <div class="grid">
            <div class="s12 l4">
                <article class="round">
                    <header><h5>1. Content & Layout</h5></header>
                     <div class="field label border">
                        <input type="file" id="meme-input" accept="image/*">
                        <input type="text">
                        <label>Background Image</label>
                    </div>
                    
                    <nav>
                        <label class="radio">
                            <input type="radio" name="meme-ratio" value="auto" checked> <span>Auto</span>
                        </label>
                        <label class="radio">
                            <input type="radio" name="meme-ratio" value="1:1"> <span>Square (1:1)</span>
                        </label>
                         <label class="radio">
                            <input type="radio" name="meme-ratio" value="9:16"> <span>Story (9:16)</span>
                        </label>
                    </nav>

                    <div class="field label border">
                        <input type="text" id="meme-top" placeholder="TOP TEXT">
                        <label>Top Text</label>
                    </div>
                     <div class="field label border">
                        <input type="text" id="meme-btm" placeholder="BOTTOM TEXT">
                        <label>Bottom Text</label>
                    </div>
                    
                     <div class="field middle-align">
                        <nav class="max">
                            <h6>Font Size</h6>
                        </nav>
                        <input type="range" id="meme-size" min="20" max="100" value="40">
                        <label>40px</label>
                    </div>
                </article>
            </div>
            
             <div class="s12 l8">
                <article class="round secondary-container center-align">
                    <header><h5>2. Result</h5></header>
                    <div id="meme-canvas-container" class="scroll" style="max-height: 600px;">
                        <canvas id="meme-canvas" style="max-width: 100%; box-shadow: 0 4px 6px rgba(0,0,0,0.3);"></canvas>
                    </div>
                     <div class="space"></div>
                    <button id="btn-dl-meme" class="fill">
                        <i>download</i> Download Card
                    </button>
                </article>
            </div>
        </div>
    </div>

    <!-- MUSIC VIDEO GEN -->
    <div id="tab-video" class="page">
        <div class="grid">
            <div class="s12 l4">
                <article class="round">
                    <header><h5>1. Assets</h5></header>
                    <div class="field label border">
                        <input type="file" id="vid-img-input" accept="image/*">
                        <input type="text">
                        <label>Image (Background)</label>
                    </div>
                    <div class="field label border">
                        <input type="file" id="vid-audio-input" accept="audio/*">
                        <input type="text">
                        <label>Audio (MP3/WAV)</label>
                    </div>
                    <div class="small-text">
                        <i class="tiny">info</i> 
                        <b>Note:</b> This process is <u>Real-Time</u>. If your audio is 3 minutes long, it will take 3 minutes to generate the video.
                    </div>
                </article>
            </div>
            <div class="s12 l8">
                <article class="round secondary-container center-align">
                    <header><h5>2. Render Video</h5></header>
                    <div id="vid-preview-container" class="relative" style="max-width: 400px; margin: 0 auto; display: none;">
                        <img id="vid-img-preview" style="width: 100%; border-radius: 8px;">
                        <div class="absolute bottom left right padding primary-container opacity">
                            <span id="vid-status-text">Ready to Record</span>
                        </div>
                    </div>
                    
                    <div class="space"></div>
                    <progress id="vid-progress" value="0" max="100" style="display: none;"></progress>
                    <div class="space"></div>

                    <button id="btn-start-record" class="fill">
                        <i>videocam</i> Start Recording
                    </button>
                    <div id="recording-msg" class="error-text" style="display:none; margin-top: 10px;">
                        <i class="tiny">warning</i> Recording in progress... Do NOT close this tab!
                    </div>
                </article>
            </div>
        </div>
    </div>
  `;

  // --- PHOTO EDITOR LOGIC ---
  let editImg = null;
  const preview = document.getElementById('edit-preview');
  
  if(document.getElementById('edit-input')) {
      document.getElementById('edit-input').addEventListener('change', (e) => {
          const file = e.target.files[0];
          if(!file) return;
          const url = URL.createObjectURL(file);
          preview.src = url;
          editImg = new Image();
          editImg.src = url;
      });
  }

  const getFilterString = () => {
      const b = document.getElementById('filter-bright').value;
      const c = document.getElementById('filter-contrast').value;
      const s = document.getElementById('filter-saturate').value;
      const g = document.getElementById('filter-gray').value;
      const se = document.getElementById('filter-sepia').value;
      return `brightness(${b}%) contrast(${c}%) saturate(${s}%) grayscale(${g}%) sepia(${se}%)`;
  };

  const updateEditPreview = () => {
      preview.style.filter = getFilterString();
      // Update badge labels
      ['bright', 'contrast', 'saturate', 'gray', 'sepia'].forEach(k => {
          const el = document.getElementById(`filter-${k}`);
          el.nextElementSibling.innerText = `${el.value}%`;
      });
  };

  ['filter-bright', 'filter-contrast', 'filter-saturate', 'filter-gray', 'filter-sepia'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateEditPreview);
  });

  document.getElementById('btn-reset-filters').addEventListener('click', () => {
      document.getElementById('filter-bright').value = 100;
      document.getElementById('filter-contrast').value = 100;
      document.getElementById('filter-saturate').value = 100;
      document.getElementById('filter-gray').value = 0;
      document.getElementById('filter-sepia').value = 0;
      updateEditPreview();
  });

  document.getElementById('btn-dl-edit').addEventListener('click', () => {
      if(!editImg) return ui('toast', {text: 'Upload an image first.'});
      
      const canvas = document.createElement('canvas');
      canvas.width = editImg.width;
      canvas.height = editImg.height;
      const ctx = canvas.getContext('2d');
      ctx.filter = getFilterString();
      ctx.drawImage(editImg, 0, 0);
      
      const link = document.createElement('a');
      link.download = 'edited-image.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
  });


  // --- SOCIAL CARD / MEME LOGIC ---
  const canvas = document.getElementById('meme-canvas');
  const ctx = canvas.getContext('2d');
  let memeImg = null;

  function renderMeme() {
      if(!memeImg) {
          // Placeholder
          canvas.width = 600;
          canvas.height = 400;
          ctx.fillStyle = '#ccc';
          ctx.fillRect(0, 0, 600, 400); 
          ctx.fillStyle = '#666';
          ctx.font = '30px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Select an Image', 300, 200);
          return;
      }

      // Aspect Ratio
      const ratioMode = document.querySelector('input[name="meme-ratio"]:checked').value;
      let w = memeImg.width;
      let h = memeImg.height;

      if(ratioMode === '1:1') {
          const side = Math.min(w, h);
          w = side; h = side;
      } else if (ratioMode === '9:16') {
          // Force vertical crop (basic implementation)
           // ideally we'd implement crop ui, but for now we'll just center crop
           if (w > h) w = h * (9/16);
           else h = w * (16/9);
      }

      canvas.width = w;
      canvas.height = h;

      // Draw Bg (Center Crop Style)
      // For simplicity in this v1, we draw the image stretched or fit. 
      // Let's do "cover" style center crop logic.
      const scale = Math.max(w / memeImg.width, h / memeImg.height);
      const x = (w / 2) - (memeImg.width / 2) * scale;
      const y = (h / 2) - (memeImg.height / 2) * scale;
      ctx.drawImage(memeImg, x, y, memeImg.width * scale, memeImg.height * scale);

      // Text Settings
      const size = parseInt(document.getElementById('meme-size').value);
      const topText = document.getElementById('meme-top').value.toUpperCase();
      const btmText = document.getElementById('meme-btm').value.toUpperCase();

      ctx.fillStyle = 'white';
      ctx.strokeStyle = 'black';
      ctx.lineWidth = size / 8;
      ctx.font = `900 ${size}px sans-serif`;
      ctx.textAlign = 'center';
      
      if(topText) {
          ctx.textBaseline = 'top';
          ctx.strokeText(topText, w/2, size/2);
          ctx.fillText(topText, w/2, size/2);
      }
      
      if(btmText) {
          ctx.textBaseline = 'bottom';
          ctx.strokeText(btmText, w/2, h - (size/2));
          ctx.fillText(btmText, w/2, h - (size/2));
      }
  }

  document.getElementById('meme-input').addEventListener('change', (e) => {
       const file = e.target.files[0];
       if(!file) return;
       const img = new Image();
       img.onload = () => {
           memeImg = img;
           renderMeme();
       };
       img.src = URL.createObjectURL(file);
  });

  ['meme-top', 'meme-btm', 'meme-size'].forEach(id => {
      document.getElementById(id).addEventListener('input', renderMeme);
  });
  
  document.querySelectorAll('input[name="meme-ratio"]').forEach(r => {
      r.addEventListener('change', renderMeme);
  });

  document.getElementById('btn-dl-meme').addEventListener('click', () => {
      if(!memeImg) return ui('toast', {text: 'Upload an image first.'});
      const link = document.createElement('a');
      link.download = 'social-card.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
  });
  
  renderMeme(); // Init placeholder


  // --- VIDEO GENERATOR LOGIC ---
  let vidImg = null;
  let vidAudio = null;

  document.getElementById('vid-img-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if(file) {
          const url = URL.createObjectURL(file);
          document.getElementById('vid-img-preview').src = url;
          document.getElementById('vid-preview-container').style.display = 'block';
          vidImg = new Image();
          vidImg.src = url;
      }
  });

  document.getElementById('vid-audio-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if(file) {
          vidAudio = new Audio(URL.createObjectURL(file));
          vidAudio.crossOrigin = 'anonymous'; // Just in case
      }
  });

  document.getElementById('btn-start-record').addEventListener('click', async () => {
      if(!vidImg || !vidAudio) return ui('toast', {text: 'Please upload both Image and Audio.'});

      const btn = document.getElementById('btn-start-record');
      const progress = document.getElementById('vid-progress');
      const msg = document.getElementById('recording-msg');
      const statusText = document.getElementById('vid-status-text');

      // Setup UI
      btn.disabled = true;
      progress.style.display = 'block';
      msg.style.display = 'block';
      statusText.innerText = 'Initializing...';

      // Setup Canvas for Recording (Match image dims, max 1080p)
      const vCanvas = document.createElement('canvas');
      let w = vidImg.width;
      let h = vidImg.height;
      
      // Basic limit to preventing crashing
      const MAX_SIDE = 1920; 
      if(w > MAX_SIDE || h > MAX_SIDE) {
          const scale = Math.min(MAX_SIDE/w, MAX_SIDE/h);
          w *= scale;
          h *= scale;
      }

      vCanvas.width = w;
      vCanvas.height = h;
      const vCtx = vCanvas.getContext('2d');
      vCtx.drawImage(vidImg, 0, 0, w, h);

      // Setup Audio Logic
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const dest = audioCtx.createMediaStreamDestination();
      const source = audioCtx.createMediaElementSource(vidAudio);
      source.connect(dest);
      source.connect(audioCtx.destination); // Let user hear it so they assume it's working

      // Setup Recorder
      const canvasStream = vCanvas.captureStream(30); // 30 FPS
      const combinedStream = new MediaStream([
          ...canvasStream.getVideoTracks(),
          ...dest.stream.getAudioTracks()
      ]);

      const recorder = new MediaRecorder(combinedStream, {
          mimeType: 'video/webm; codecs=vp9'
      });

      const chunks = [];
      recorder.ondataavailable = e => chunks.push(e.data);
      
      recorder.onstop = () => {
          const blob = new Blob(chunks, { 'type' : 'video/webm' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.style.display = 'none';
          a.href = url;
          a.download = 'music-video.webm';
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          
          // Cleanup
          btn.disabled = false;
          progress.style.display = 'none';
          msg.style.display = 'none';
          statusText.innerText = 'Ready to Record';
          ui('toast', {text: 'Video Downloaded!'});
      };

      // Loop to keep drawing canvas (required for stream to be active in some browsers)
      function draw() {
          if (!btn.disabled) return;
          vCtx.drawImage(vidImg, 0, 0, w, h);
          requestAnimationFrame(draw);
          
          // Update Progress
          if(vidAudio.duration) {
              const pct = (vidAudio.currentTime / vidAudio.duration) * 100;
              progress.value = pct;
              statusText.innerText = `Recording: ${Math.round(pct)}%`;
          }
      }

      // START
      recorder.start();
      vidAudio.play();
      draw();
      
      vidAudio.onended = () => {
          recorder.stop();
          vidAudio.currentTime = 0;
          source.disconnect(); // Clean up audio graph
      };
  });
}

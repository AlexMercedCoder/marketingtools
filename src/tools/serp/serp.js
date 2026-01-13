export function renderSerpTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12 l5">
        <article class="round">
            <header><h5>Snippet Info</h5></header>
             <div class="field label border">
                <input type="text" id="serp-title" value="Your Page Title Goes Here">
                <label>Title</label>
                <span class="helper">Max ~600px (approx 60 chars)</span>
            </div>
             <div class="field textarea label border">
                <textarea id="serp-desc" rows="4">This is an example description that will show up in the search results. Make it catchy!</textarea>
                <label>Description</label>
                <span class="helper">Max ~960px (approx 160 chars)</span>
            </div>
             <div class="field label border">
                <input type="text" id="serp-url" value="example.com">
                <label>URL (Domain)</label>
            </div>
            
             <details>
                <summary>Rich Snippet (Optional)</summary>
                 <div class="field label border">
                    <input type="number" id="serp-rating" value="0" max="5" min="0" step="0.1">
                    <label>Star Rating (0-5)</label>
                </div>
                 <div class="field label border">
                    <input type="text" id="serp-date">
                    <label>Date (e.g. Oct 24, 2025)</label>
                </div>
            </details>
        </article>
      </div>

      <div class="s12 l7">
        <article class="round center-align secondary-container">
            <nav class="center-align">
                <label class="radio">
                    <input type="radio" name="serp-dev" value="desktop" checked>
                    <span>Desktop</span>
                </label>
                <label class="radio">
                    <input type="radio" name="serp-dev" value="mobile">
                    <span>Mobile</span>
                </label>
            </nav>
            
            <div class="space"></div>

            <!-- Preview Container -->
            <div id="serp-preview" class="surface round padding left-align" style="background: white; color: black; font-family: arial, sans-serif;">
                
                <!-- Google Style Result -->
                <div class="serp-item" style="max-width: 600px;">
                    <cite style="display: block; font-style: normal; font-size: 14px; color: #202124; margin-bottom: 2px;">
                        <span id="prev-url-cite">example.com</span>
                    </cite>
                     <h3 style="font-size: 20px; font-weight: 400; color: #1a0dab; margin: 0; padding: 0; cursor: pointer; line-height: 1.3;">
                         <span id="prev-title" style="text-decoration: hover:underline;">Your Page Title Goes Here</span>
                     </h3>
                     
                     <div id="prev-rich" style="color: #4d5156; font-size: 14px; margin-top: 2px; display: none;">
                        <span style="color: #e37400;">★★★★★</span> 
                        <span id="prev-rating-val">4.5</span>
                     </div>

                     <div style="font-size: 14px; color: #4d5156; line-height: 1.58; margin-top: 4px;">
                        <span id="prev-date" style="color: #5f6368; display: none;"></span>
                        <span id="prev-desc">This is an example description...</span>
                     </div>
                </div>

            </div>
        </article>
      </div>
    </div>
  `;

  const update = () => {
     const title = document.getElementById('serp-title').value;
     const desc = document.getElementById('serp-desc').value;
     const url = document.getElementById('serp-url').value;
     const rating = document.getElementById('serp-rating').value;
     const date = document.getElementById('serp-date').value;
     const isMobile = document.querySelector('input[name="serp-dev"]:checked').value === 'mobile';

     document.getElementById('prev-title').innerText = title || 'Title...';
     document.getElementById('prev-desc').innerText = desc || 'Description...';
     
     // URL formatting
     if(isMobile) {
         document.getElementById('prev-url-cite').innerText = url ? `${url}` : 'example.com'; 
         // Mobile usually shows favicon and site name, keeping simple for now
     } else {
         document.getElementById('prev-url-cite').innerText = url ? `https://${url}` : 'https://example.com';
     }

     const richDiv = document.getElementById('prev-rich');
     if (rating > 0) {
         richDiv.style.display = 'block';
         let stars = '';
         for(let i=0; i<5; i++) stars += (i < Math.floor(rating)) ? '★' : '☆';
         richDiv.innerHTML = `<span style="color: #e37400;">${stars}</span> Rating: ${rating}`;
     } else {
         richDiv.style.display = 'none';
     }

     const dateSpan = document.getElementById('prev-date');
     if (date) {
         dateSpan.style.display = 'inline';
         dateSpan.innerText = `${date} — `;
     } else {
         dateSpan.style.display = 'none';
     }
  };

  ['serp-title', 'serp-desc', 'serp-url', 'serp-rating', 'serp-date'].forEach(id => {
      document.getElementById(id).addEventListener('input', update);
  });
  
  const radios = document.querySelectorAll('input[name="serp-dev"]');
  radios.forEach(r => r.addEventListener('change', update));
}

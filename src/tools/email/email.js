export function renderEmailTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12 l6">
        <article class="round">
            <header><h5>Email Setup</h5></header>
            <div class="field label border">
                <input type="text" id="email-subject">
                <label>Subject Line</label>
                <span class="helper" id="subject-count">0 chars (Rec: 40-60)</span>
            </div>
            <div class="field label border">
                <input type="text" id="email-preheader">
                <label>Preheader Text</label>
                <span class="helper">The snippet shown after the subject line.</span>
            </div>
            
            <div class="space"></div>
            
            <div id="email-analysis" class="round surface-container-low padding" style="display:none;">
                <h6>Analysis</h6>
                <ul id="analysis-list"></ul>
            </div>
        </article>
      </div>

      <div class="s12 l6">
        <article class="round secondary-container">
            <header><h5>Mobile Preview (iPhone)</h5></header>
            
            <!-- Lock Screen Notification Mockup -->
            <div class="surface round padding margin-bottom" style="font-family: sans-serif; max-width: 320px; margin: 0 auto; background: rgba(255,255,255,0.9); color: black;">
                <div class="row no-space">
                    <div class="max">
                         <div style="font-size: 10px; text-transform: uppercase; color: #666; margin-bottom: 2px;">Mail</div>
                    </div>
                    <div><small style="font-size: 10px; color: #666;">now</small></div>
                </div>
                <div style="font-weight: 600; font-size: 13px; margin-bottom: 2px;">Sender Name</div>
                <div style="font-weight: 400; font-size: 13px; margin-bottom: 2px;" id="prev-lock-subject">Subject Line</div>
                <div style="font-size: 13px; color: #333;" id="prev-lock-pre">Preheader text...</div>
            </div>

            <div class="space"></div>

            <!-- Inbox Row Mockup -->
            <div class="surface round padding" style="font-family: sans-serif; border-bottom: 1px solid #ccc; background: white; color: black;">
                <div style="font-weight: 700; font-size: 16px; margin-bottom: 2px;">Sender Name</div>
                <div style="font-size: 14px; margin-bottom: 2px; line-height: 1.2;">
                    <span id="prev-inbox-subject">Subject Line</span>
                    <span style="color: #8e8e93;" id="prev-inbox-pre"> - Preheader text...</span>
                </div>
            </div>

        </article>
      </div>
    </div>
  `;

  const spamWords = ['free', 'guarantee', 'risk-free', 'urgent', 'winner', 'money', 'cash', 'credit', 'act now', 'limited time', '$$$'];

  const analyze = () => {
    const subject = document.getElementById('email-subject').value;
    const preheader = document.getElementById('email-preheader').value;
    
    // Update Previews
    document.getElementById('prev-lock-subject').innerText = subject || 'Subject Line';
    document.getElementById('prev-lock-pre').innerText = preheader || 'Preheader text...';
    
    document.getElementById('prev-inbox-subject').innerText = subject || 'Subject Line';
    document.getElementById('prev-inbox-pre').innerText = preheader ? ` - ${preheader}` : ' - Preheader text...';

    // Update Counts & Analysis
    const subLen = subject.length;
    const countEl = document.getElementById('subject-count');
    countEl.innerText = `${subLen} chars (Rec: 40-60)`;
    
    if (subLen > 0) {
        if (subLen < 40) countEl.style.color = 'var(--primary)'; // Maybe ok
        else if (subLen <= 60) countEl.style.color = 'green'; // Good
        else countEl.style.color = 'orange'; // Too long
    } else {
        countEl.style.color = 'var(--on-surface-variant)';
    }

    const issues = [];
    if (subLen > 60) issues.push('Subject line may be truncated on mobile.');
    
    const lowerSub = subject.toLowerCase();
    spamWords.forEach(word => {
        if (lowerSub.includes(word)) {
            issues.push(`Possible spam trigger: "${word}"`);
        }
    });

    if (subject === subject.toUpperCase() && subLen > 5) {
        issues.push('Avoid using all caps.');
    }

    const analysisDiv = document.getElementById('email-analysis');
    const list = document.getElementById('analysis-list');
    list.innerHTML = '';
    
    if (issues.length > 0) {
        analysisDiv.style.display = 'block';
        issues.forEach(iss => {
            const li = document.createElement('li');
            li.innerText = iss;
            list.appendChild(li);
        });
    } else if (subLen > 0) {
         analysisDiv.style.display = 'block';
         list.innerHTML = '<li>✅ No major issues detected.</li>';
    } else {
        analysisDiv.style.display = 'none';
    }
  };

  document.getElementById('email-subject').addEventListener('input', analyze);
  document.getElementById('email-preheader').addEventListener('input', analyze);
}

export function renderKeywordTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12 l7">
        <article class="round">
            <header><h5>Content Analysis</h5></header>
            <div class="field textarea border label">
                <textarea id="kw-input" rows="12"></textarea>
                <label>Paste your content here</label>
            </div>
            <div class="row">
                <button class="fill full-width" id="btn-analyze">Analyze Content</button>
            </div>
        </article>
      </div>

      <div class="s12 l5">
        <article class="round secondary-container">
            <header><h5>Statistics</h5></header>
            <div class="grid">
                <div class="s6 center-align">
                    <h4 id="stat-words">0</h4>
                    <small>Words</small>
                </div>
                <div class="s6 center-align">
                    <h4 id="stat-chars">0</h4>
                    <small>Characters</small>
                </div>
                <div class="s6 center-align">
                    <h4 id="stat-time">0m</h4>
                    <small>Reading Time</small>
                </div>
                <div class="s6 center-align">
                    <h4 id="stat-sentences">0</h4>
                    <small>Sentences</small>
                </div>
            </div>
        </article>

        <article class="round">
            <header><h5>Top Keywords</h5></header>
            <div id="kw-results">
                <p class="center-align opacity">Analyze text to see keywords.</p>
            </div>
        </article>
      </div>
    </div>
  `;

  const stopwords = new Set(['a','about','above','after','again','against','all','am','an','and','any','are','aren\'t','as','at','be','because','been','before','being','below','between','both','but','by','can\'t','cannot','could','couldn\'t','did','didn\'t','do','does','doesn\'t','doing','don\'t','down','during','each','few','for','from','further','had','hadn\'t','has','hasn\'t','have','haven\'t','having','he','he\'d','he\'ll','he\'s','her','here','here\'s','hers','herself','him','himself','his','how','how\'s','i','i\'d','i\'ll','i\'m','i\'ve','if','in','into','is','isn\'t','it','it\'s','its','itself','let\'s','me','more','most','mustn\'t','my','myself','no','nor','not','of','off','on','once','only','or','other','ought','our','ours','ourselves','out','over','own','same','shan\'t','she','she\'d','she\'ll','she\'s','should','shouldn\'t','so','some','such','than','that','that\'s','the','their','theirs','them','themselves','then','there','there\'s','these','they','they\'d','they\'ll','they\'re','they\'ve','this','those','through','to','too','under','until','up','very','was','wasn\'t','we','we\'d','we\'ll','we\'re','we\'ve','were','weren\'t','what','what\'s','when','when\'s','where','where\'s','which','while','who','who\'s','whom','why','why\'s','with','won\'t','would','wouldn\'t','you','you\'d','you\'ll','you\'re','you\'ve','your','yours','yourself','yourselves']);

  const countWords = (text) => {
      const words = text.toLowerCase().match(/\b\w+(?:'\w+)?\b/g) || [];
      return words;
  };

  const getFrequency = (words) => {
      const freq = {};
      words.forEach(w => {
          if (!stopwords.has(w) && w.length > 2) {
              freq[w] = (freq[w] || 0) + 1;
          }
      });
      return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 10);
  };

  document.getElementById('btn-analyze').addEventListener('click', () => {
      const text = document.getElementById('kw-input').value;
      const words = countWords(text);
      const charCount = text.length;
      const sentenceCount = (text.match(/[.!?]+/g) || []).length || 1;
      const readTime = Math.ceil(words.length / 200);

      document.getElementById('stat-words').innerText = words.length;
      document.getElementById('stat-chars').innerText = charCount;
      document.getElementById('stat-time').innerText = `< ${readTime}m`;
      document.getElementById('stat-sentences').innerText = sentenceCount;

      const topKw = getFrequency(words);
      
      const resultsDiv = document.getElementById('kw-results');
      if (topKw.length === 0) {
           resultsDiv.innerHTML = '<p class="center-align opacity">No significant keywords found.</p>';
      } else {
          let html = '<table class="stripes max"><thead><tr><th>Word</th><th>Count</th></tr></thead><tbody>';
          topKw.forEach(([word, count]) => {
              html += `<tr><td>${word}</td><td>${count}</td></tr>`;
          });
          html += '</tbody></table>';
          resultsDiv.innerHTML = html;
      }
  });
}

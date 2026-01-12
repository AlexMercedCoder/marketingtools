export function renderAiPromptTool(container) {
  container.innerHTML = `
    <div class="grid">
        <div class="s12 m6">
            <article class="round">
                <header><h5>AI Prompt Config</h5></header>
                <div class="field label border">
                    <input type="text" id="ai-topic">
                    <label>Topic / Title</label>
                </div>
                <div class="field label border">
                    <select id="ai-tone">
                        <option value="Professional">Professional</option>
                        <option value="Conversational">Conversational</option>
                        <option value="Technical">Technical</option>
                        <option value="Humorous">Humorous</option>
                    </select>
                    <label>Tone</label>
                </div>
                <div class="field label border">
                    <input type="text" id="ai-audience">
                    <label>Target Audience</label>
                </div>
                 <div class="field label border">
                    <input type="text" id="ai-keywords">
                    <label>SEO Keywords</label>
                </div>
                 <div class="field label border">
                    <input type="number" id="ai-length" value="1000">
                    <label>Length (Words)</label>
                </div>
                <div class="mt-2">
                    <button class="fill full-width" id="btn-gen-prompt">Generate Prompt</button>
                </div>
            </article>
            <article class="round tertiary-container">
                <header><h5>Marketing Tip 💡</h5></header>
                <p>AI is a tool, not a replacement. Use this prompt to get a first draft, then edit heavily to add your unique voice and facts!</p>
            </article>
        </div>
        <div class="s12 m6">
             <article class="round">
                <header><h5>Prompt for ChatGPT/Claude/Gemini</h5></header>
                <div class="field textarea border">
                    <textarea id="ai-output" rows="15" readonly></textarea>
                </div>
                 <button class="border full-width" id="btn-copy-prompt">Copy Prompt</button>
            </article>
        </div>
    </div>
  `;

  const generate = () => {
      const topic = document.getElementById('ai-topic').value;
      const tone = document.getElementById('ai-tone').value;
      const audience = document.getElementById('ai-audience').value;
      const keywords = document.getElementById('ai-keywords').value;
      const length = document.getElementById('ai-length').value;

      const prompt = `Act as an expert SEO Content Writer.
      
Write a comprehensive blog post about: "${topic}".

**Configuration:**
- **Tone:** ${tone}
- **Target Audience:** ${audience}
- **Target Length:** Approx ${length} words
- **SEO Keywords to Include:** ${keywords}

**Structure:**
1. **Catchy Title:** Create a title that drives clicks.
2. **Introduction:** Hook the reader and define the problem.
3. **Body Paragraphs:** Use H2 and H3 headers to break up text. Use bullet points for readability.
4. **Conclusion:** Summarize key points and include a Call to Action (CTA).

**Constraint:**
Ensure the content is original, valuable, and avoids fluff. Write in active voice.`;

      document.getElementById('ai-output').value = prompt;
  };

  document.getElementById('btn-gen-prompt').addEventListener('click', generate);
  document.getElementById('btn-copy-prompt').addEventListener('click', () => {
      navigator.clipboard.writeText(document.getElementById('ai-output').value);
      ui('toast', {text: 'Copied Prompt!'});
  });
}

export function renderSlugTool(container) {
  container.innerHTML = `
    <article class="round center-align">
        <h5>Slug Generator</h5>
        <div class="field label border">
            <input type="text" id="slug-input">
            <label>Enter Text</label>
        </div>
        <div class="field border label">
            <input type="text" id="slug-output" readonly>
            <label>Slug</label>
        </div>
        <button id="btn-copy-slug" class="fill">Copy Slug</button>
    </article>
  `;
  
  const input = document.getElementById('slug-input');
  const output = document.getElementById('slug-output');
  
  input.addEventListener('input', () => {
      output.value = input.value
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
  });
  
  document.getElementById('btn-copy-slug').addEventListener('click', () => {
      if(output.value) {
        navigator.clipboard.writeText(output.value);
        ui('toast', {text: 'Copied!'});
      }
  });
}

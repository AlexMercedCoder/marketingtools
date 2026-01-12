export function renderOGTool(container) {
    container.innerHTML = `
      <article class="round center-align">
          <h5>Open Graph Preview</h5>
          <p>Please use the Meta Tag Generator tool for OG previews.</p>
          <button class="chip" onclick="location.hash='#meta'">Go to Meta Tool</button>
      </article>
    `;
  }

import './style.css';
import { StorageService } from './services/storage.js';

// Force unregister stale SWs (Fix for mismatched localhost cache)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(function(registrations) {
    for(let registration of registrations) {
      registration.unregister();
    }
  });
}

// Router Logic
const app = document.getElementById('app');
const navLinks = document.querySelectorAll('nav a');

const routes = {
  '#qr': () => import('./tools/qr/qr.js').then(m => m.renderQRTool(app)),
  '#utm': () => import('./tools/utm/utm.js').then(m => m.renderUTMTool(app)),
  '#meta': () => import('./tools/meta/meta.js').then(m => m.renderMetaTool(app)),
  '#json': () => import('./tools/json/json.js').then(m => m.renderJsonTool(app)),
  '#slug': () => import('./tools/slug/slug.js').then(m => m.renderSlugTool(app)), // Bonus
  '#og': () => import('./tools/og/og.js').then(m => m.renderOGTool(app)), // Bonus
  '#seo-guide': () => import('./tools/seo-guide/seo-guide.js').then(m => m.renderSeoGuideTool(app)),
  '#blog-template': () => import('./tools/blog-template/blog-template.js').then(m => m.renderBlogTemplateTool(app)),
  '#ai-prompt': () => import('./tools/ai-prompt/ai-prompt.js').then(m => m.renderAiPromptTool(app)),
  '#robots': () => import('./tools/robots/robots.js').then(m => m.renderRobotsTool(app)),
  '#keyword': () => import('./tools/keyword/keyword.js').then(m => m.renderKeywordTool(app)),
  '#email': () => import('./tools/email/email.js').then(m => m.renderEmailTool(app)),
  '#contrast': () => import('./tools/contrast/contrast.js').then(m => m.renderContrastTool(app)),
  '#serp': () => import('./tools/serp/serp.js').then(m => m.renderSerpTool(app)),
  '#image': () => import('./tools/image/image.js').then(m => m.renderImageTool(app)),
  '#media': () => import('./tools/media/media.js').then(m => m.renderMediaTool(app)),
  '#pdf': () => import('./tools/pdf/pdf.js').then(m => m.renderPdfTool(app)),
  '#ocr': () => import('./tools/ocr/ocr.js').then(m => m.renderOcrTool(app)),
  '#pdf-img': () => import('./tools/pdf-img/pdf-img.js').then(m => m.renderPdfImgTool(app)),
  'default': () => {
    app.innerHTML = `
      <article class="round center-align large-padding">
        <i>handyman</i>
        <h5>Welcome to Marketer Tools</h5>
        <p>Select a tool from the sidebar to get started.</p>
        <div class="row">
            <button class="chip" onclick="location.hash='#qr'">QR Generator</button>
            <button class="chip" onclick="location.hash='#utm'">UTM Builder</button>
            <button class="chip" onclick="location.hash='#seo-guide'">SEO Guide</button>
            <button class="chip" onclick="location.hash='#robots'">Robots.txt</button>
            <button class="chip" onclick="location.hash='#image'">Image Optimizer</button>
            <button class="chip" onclick="location.hash='#pdf'">PDF Tools</button>
            <button class="chip" onclick="location.hash='#media'">Media Studio</button>
        </div>
      </article>
    `;
  }
};

async function handleRoute() {
  const hash = location.hash || 'default';
  
  // Update Nav
  navLinks.forEach(link => {
    if (link.getAttribute('href') === hash) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Render Module
  const renderer = routes[hash] || routes['default'];
  try {
    app.innerHTML = '<div class="center-align"><progress class="circle"></progress></div>'; // Loading
    await renderer();
    // Re-initialize UI bits if needed (Beer CSS usually handles this with observers, but sometimes we need to kick it)
    if (window.ui) window.ui(); 
  } catch (e) {
    console.error(e);
    app.innerHTML = `<article class="error"><h5>Error loading tool</h5><p>${e.message}</p></article>`;
  }
}

// Init
window.addEventListener('hashchange', handleRoute);
window.addEventListener('load', () => {
    handleRoute();
    StorageService.open().then(() => console.log('DB Ready'));

    // Theme Switcher
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check saved theme
    if(localStorage.getItem('theme') === 'dark') {
        body.classList.remove('light');
        body.classList.add('dark');
        themeBtn.innerHTML = '<i>light_mode</i>';
    }

    themeBtn.addEventListener('click', () => {
        if (body.classList.contains('light')) {
            body.classList.remove('light');
            body.classList.add('dark');
            themeBtn.innerHTML = '<i>light_mode</i>';
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark');
            body.classList.add('light');
            themeBtn.innerHTML = '<i>dark_mode</i>';
            localStorage.setItem('theme', 'light');
        }
    });
});

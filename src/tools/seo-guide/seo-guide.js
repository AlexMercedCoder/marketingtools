export function renderSeoGuideTool(container) {
  container.innerHTML = `
    <div class="grid">
      <div class="s12 m3">
        <article class="round">
            <nav class="drawer">
                <a href="javascript:void(0)" class="scroll-link" data-target="technical">Technical SEO</a>
                <a href="javascript:void(0)" class="scroll-link" data-target="onpage">On-Page SEO</a>
                <a href="javascript:void(0)" class="scroll-link" data-target="content">Content Strategy</a>
            </nav>
        </article>
      </div>
      <div class="s12 m9">
        <article class="round" id="technical">
            <header>
                <i class="large text-primary">settings</i>
                <h5>Technical SEO</h5>
            </header>
            <p>Technical SEO ensures that search engines can crawl, index, and interpret your website without issues.</p>
            <div class="row">
                <div class="max">
                    <h6>XML Sitemaps</h6>
                    <p class="small-text">Submit a sitemap to Google Search Console to help bots discover your pages.</p>
                </div>
            </div>
            <div class="divider"></div>
            <div class="row">
                <div class="max">
                     <h6>Robots.txt</h6>
                     <p class="small-text">Use this file to tell bots which pages NOT to visit (e.g. admin panels).</p>
                </div>
            </div>
            <div class="divider"></div>
             <div class="row">
                <div class="max">
                     <h6>Core Web Vitals</h6>
                     <p class="small-text">Speed matters. Optimize LCP (Largest Contentful Paint) by compressing images and using lazy loading.</p>
                </div>
            </div>
        </article>
        
        <article class="round" id="onpage">
            <header>
                <i class="large text-secondary">edit_document</i>
                <h5>On-Page SEO</h5>
            </header>
             <p>On-page factors are the elements on your website that you have direct control over.</p>
              <div class="row">
                <div class="max">
                    <h6>Title Tags</h6>
                    <p class="small-text">The #1 ranking factor. Keep it unique, descriptive, and under 60 characters.</p>
                </div>
            </div>
            <div class="divider"></div>
            <div class="row">
                <div class="max">
                     <h6>Meta Descriptions</h6>
                     <p class="small-text">Your "ad copy" in search results. Keep it under 160 chars and include a call to action.</p>
                </div>
            </div>
             <div class="divider"></div>
            <div class="row">
                <div class="max">
                     <h6>Heading Structure (H1-H6)</h6>
                     <p class="small-text">Use one H1 per page for the main topic. Use H2s and H3s to organize subtopics.</p>
                </div>
            </div>
        </article>
        
        <article class="round" id="content">
            <header>
                 <i class="large text-tertiary">psychology</i>
                <h5>Content Strategy</h5>
            </header>
            <p>Content is king. Create high-quality content that satisfies user intent.</p>
             <div class="row">
                <div class="max">
                    <h6>Keyword Research</h6>
                    <p class="small-text">Identify what your audience is searching for before you write.</p>
                </div>
            </div>
            <div class="divider"></div>
            <div class="row">
                <div class="max">
                     <h6>E-E-A-T</h6>
                     <p class="small-text">Experience, Expertise, Authoritativeness, and Trustworthiness. Demonstrate these in your writing.</p>
                </div>
            </div>
             <div class="divider"></div>
            <div class="row">
                <div class="max">
                     <h6>Internal Linking</h6>
                     <p class="small-text">Link to other relevant pages on your site to distribute "link juice" and keep users engaged.</p>
                </div>
            </div>
        </article>
      </div>
    </div>
  `;
  
  // Simple scroll logic
  container.querySelectorAll('.scroll-link').forEach(link => {
      link.addEventListener('click', (e) => {
          const targetId = e.target.dataset.target;
          document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
      });
  });
}

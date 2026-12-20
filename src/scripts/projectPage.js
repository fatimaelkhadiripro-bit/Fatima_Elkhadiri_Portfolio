import { embeddedProjects, projectSections } from './projectsData.js';

const getProjectPageUrl = (id) => `${import.meta.env.BASE_URL}projects/${id}.html`;
const getSiteUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

const isMediaVideo = (url) => {
  if (!url) return false;
  const lower = url.toLowerCase();
  return lower.endsWith('.mp4') || lower.endsWith('.webm') || lower.endsWith('.ogg');
};

const renderMediaElement = (media) => {
  if (isMediaVideo(media.url)) {
    return `<video id="project-main-media" controls autoplay loop muted>
      <source src="${media.url}" type="video/mp4">
      Votre navigateur ne prend pas en charge la lecture de vidéos MP4.
    </video>`;
  }
  return `<img id="project-main-media" src="${media.url}" alt="${media.caption}">`;
};

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('project-detail-root');
  if (!root) return;

  const projectId = document.body.dataset.projectId;
  const projIdx = embeddedProjects.findIndex(p => p.id === projectId);

  if (projIdx === -1) {
    root.innerHTML = `
      <section class="container" style="padding:5rem 1.5rem; text-align:center;">
        <h1 class="section-title">Projet introuvable</h1>
        <p class="section-subtitle" style="margin-bottom:2rem;">Ce projet n'existe pas ou a été déplacé.</p>
        <a href="${getSiteUrl('projects.html')}" class="btn btn-primary">← Retour aux projets</a>
      </section>
    `;
    return;
  }

  const proj = embeddedProjects[projIdx];
  const section = projectSections.find(s => s.id === proj.section);
  const prevProj = projIdx > 0 ? embeddedProjects[projIdx - 1] : embeddedProjects[embeddedProjects.length - 1];
  const nextProj = projIdx < embeddedProjects.length - 1 ? embeddedProjects[projIdx + 1] : embeddedProjects[0];
  const gallery = proj.gallery && proj.gallery.length > 0 ? proj.gallery : [{ url: proj.image, caption: proj.title }];
  const relatedProjects = embeddedProjects.filter(p => p.section === proj.section && p.id !== proj.id);

  let activeIdx = 0;

  root.innerHTML = `
    <section class="project-detail-hero">
      <div class="container">
        <nav class="project-breadcrumb" aria-label="Fil d'Ariane">
          <a href="${getSiteUrl('index.html')}">Accueil</a>
          <span class="sep">/</span>
          <a href="${getSiteUrl('projects.html')}">Projets</a>
          ${section ? `
            <span class="sep">/</span>
            <a href="${getSiteUrl('projects.html')}">${section.label.replace(/^[^\wÀ-ÿ]+\s*/, '')}</a>
          ` : ''}
          <span class="sep">/</span>
          <span style="color:var(--text-main);">${proj.title}</span>
        </nav>

        <div class="project-detail-header">
          <div class="project-detail-meta">
            <div class="section-tag" style="margin-bottom:0;"><span class="dot"></span> ${proj.category}</div>
            <span class="project-detail-badge">${proj.badge}</span>
          </div>

          <h1 class="project-detail-title">${proj.title}</h1>
          <p class="project-detail-desc">${proj.description}</p>

          <div class="project-detail-actions">
            <a href="${getSiteUrl('projects.html')}" class="btn">← Tous les projets</a>
            ${proj.pdfReport ? `
              <a href="${proj.pdfReport}" target="_blank" rel="noopener noreferrer" class="btn btn-amber">
                📄 Ouvrir le Rapport PDF
              </a>
            ` : ''}
            ${proj.cadlabUrl ? `
              <a href="${proj.cadlabUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                🔗 Voir sur CADLAB.io
              </a>
            ` : ''}
            <button type="button" id="copy-project-link-btn" class="btn">
              🔗 Copier le lien
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="container project-detail-body">
      ${proj.pdfReport ? `
        <div class="project-banner-card amber">
          <div class="project-banner-top">
            <div>
              <div style="font-family:var(--font-sans); font-size:0.95rem; font-weight:700; color:var(--amber-glow);">📄 Rapport technique disponible</div>
              <div style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); margin-top:0.15rem;">${proj.pdfTitle}</div>
            </div>
            <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
              <button type="button" id="toggle-pdf-preview-btn" class="btn">
                👁 Afficher l'aperçu PDF
              </button>
              <a href="${proj.pdfReport}" target="_blank" rel="noopener noreferrer" class="btn btn-amber">
                📥 Ouvrir / Télécharger
              </a>
            </div>
          </div>
          <iframe id="project-pdf-frame" class="project-pdf-frame" title="Aperçu ${proj.pdfTitle}" data-src="${proj.pdfReport}"></iframe>
        </div>
      ` : ''}

      <div class="project-gallery-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div style="font-family:var(--font-mono); font-size:0.78rem; color:var(--cyan-glow); font-weight:600; letter-spacing:0.5px;">
            GALERIE & MÉDIAS
          </div>
          <div id="gallery-counter" style="font-family:var(--font-mono); font-size:0.78rem; color:var(--text-dim);">
            1 / ${gallery.length}
          </div>
        </div>

        <div class="project-media-viewport" id="project-media-viewport">
          ${renderMediaElement(gallery[0])}
          ${gallery.length > 1 ? `
            <button type="button" class="gallery-nav-btn prev" id="gallery-prev-btn" aria-label="Média précédent">‹</button>
            <button type="button" class="gallery-nav-btn next" id="gallery-next-btn" aria-label="Média suivant">›</button>
          ` : ''}
        </div>

        <div id="project-gallery-caption" class="project-gallery-caption">
          📌 ${gallery[0].caption}
        </div>

        ${gallery.length > 1 ? `
          <div class="project-gallery-thumbs">
            ${gallery.map((item, idx) => `
              <button type="button" class="project-gallery-thumb ${idx === 0 ? 'active' : ''}" data-idx="${idx}" aria-label="Voir le média ${idx + 1}">
                ${isMediaVideo(item.url) ? `
                  <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:rgba(0,240,255,0.12); color:var(--cyan-glow); font-size:1.35rem;">▶</div>
                ` : `
                  <img src="${item.url}" alt="${item.caption}">
                `}
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div class="project-info-grid">
        <div class="project-info-panel">
          <h2 style="color:var(--cyan-glow);">⚙ Spécifications Techniques</h2>
          <div class="project-specs-list">
            ${Object.entries(proj.specs).map(([key, val]) => `
              <div class="project-spec-box">
                <div class="label">${key}</div>
                <div class="value">${val}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="project-info-panel">
          <h2 style="color:var(--amber-glow);">❖ Composants, Stack & Matériel (BOM)</h2>
          <ul class="project-bom-list">
            ${proj.bom.map(item => `
              <li>
                <span class="bullet">❖</span>
                <span>${item}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>

      <nav class="project-nav-footer" aria-label="Navigation entre projets">
        <a href="${getProjectPageUrl(prevProj.id)}" class="project-nav-card prev">
          <span class="dir">← Projet précédent</span>
          <span class="name">${prevProj.title}</span>
        </a>
        <a href="${getProjectPageUrl(nextProj.id)}" class="project-nav-card next">
          <span class="dir">Projet suivant →</span>
          <span class="name">${nextProj.title}</span>
        </a>
      </nav>

      ${relatedProjects.length > 0 ? `
        <div style="padding-top:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.5rem;">
            <h2 style="font-size:1.35rem; font-weight:800; color:var(--text-main);">
              Autres projets ${section ? section.label.replace(/^[^\wÀ-ÿ]+\s*/, '') : ''}
            </h2>
            <a href="${getSiteUrl('projects.html')}" style="font-family:var(--font-mono); font-size:0.8rem; color:var(--cyan-glow); text-decoration:none;">
              Voir tous les projets →
            </a>
          </div>
          <div class="projects-grid">
            ${relatedProjects.map(rp => `
              <div class="project-card">
                <a href="${getProjectPageUrl(rp.id)}" class="project-card-link">
                  <div class="project-img-wrapper">
                    <img src="${rp.image}" alt="${rp.title}">
                    <div class="project-badge">${rp.badge}</div>
                  </div>
                </a>
                <div class="project-body">
                  <div style="font-family:var(--font-mono); font-size:0.75rem; font-weight:600; color:var(--cyan-glow); margin-bottom:0.35rem; letter-spacing:0.5px;">
                    ${rp.category.toUpperCase()}
                  </div>
                  <a href="${getProjectPageUrl(rp.id)}" class="project-card-link">
                    <h3 class="project-title">${rp.title}</h3>
                  </a>
                  <p class="project-desc">${rp.description}</p>
                  <div class="project-actions">
                    <a href="${getProjectPageUrl(rp.id)}" class="btn btn-primary" style="width:100%; justify-content:center;">
                      Voir le projet →
                    </a>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </section>
  `;

  // Gallery switcher
  const updateGallery = (newIdx) => {
    activeIdx = (newIdx + gallery.length) % gallery.length;
    const media = gallery[activeIdx];
    const viewport = document.getElementById('project-media-viewport');
    const captionEl = document.getElementById('project-gallery-caption');
    const counterEl = document.getElementById('gallery-counter');

    if (viewport) {
      const oldMedia = document.getElementById('project-main-media');
      if (oldMedia) {
        oldMedia.outerHTML = renderMediaElement(media);
      }
    }
    if (captionEl) captionEl.textContent = `📌 ${media.caption}`;
    if (counterEl) counterEl.textContent = `${activeIdx + 1} / ${gallery.length}`;

    document.querySelectorAll('.project-gallery-thumb').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === activeIdx);
    });
  };

  if (gallery.length > 1) {
    document.getElementById('gallery-prev-btn')?.addEventListener('click', () => updateGallery(activeIdx - 1));
    document.getElementById('gallery-next-btn')?.addEventListener('click', () => updateGallery(activeIdx + 1));
    document.querySelectorAll('.project-gallery-thumb').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        updateGallery(idx);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') updateGallery(activeIdx - 1);
      if (e.key === 'ArrowRight') updateGallery(activeIdx + 1);
    });
  }

  // Copy link button
  const copyBtn = document.getElementById('copy-project-link-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const original = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(window.location.href);
        copyBtn.textContent = '✓ Lien copié !';
        copyBtn.style.borderColor = 'var(--green-glow)';
        copyBtn.style.color = 'var(--green-glow)';
      } catch {
        copyBtn.textContent = window.location.href;
      }
      setTimeout(() => {
        copyBtn.textContent = original;
        copyBtn.style.borderColor = '';
        copyBtn.style.color = '';
      }, 2500);
    });
  }

  // Toggle inline PDF preview
  const togglePdfBtn = document.getElementById('toggle-pdf-preview-btn');
  const pdfFrame = document.getElementById('project-pdf-frame');
  if (togglePdfBtn && pdfFrame) {
    togglePdfBtn.addEventListener('click', () => {
      const isOpen = pdfFrame.classList.toggle('open');
      if (isOpen && !pdfFrame.getAttribute('src')) {
        pdfFrame.setAttribute('src', pdfFrame.getAttribute('data-src'));
      }
      togglePdfBtn.textContent = isOpen ? '🙈 Masquer l\'aperçu PDF' : '👁 Afficher l\'aperçu PDF';
    });
  }
});

import{e as i,p as L}from"./projectsData-e460a08b.js";const m=a=>`/Fatima_Elkhadiri_Portfolio/projects/${a}.html`,c=a=>`/Fatima_Elkhadiri_Portfolio/${a.replace(/^\//,"")}`,k=a=>{if(!a)return!1;const d=a.toLowerCase();return d.endsWith(".mp4")||d.endsWith(".webm")||d.endsWith(".ogg")},E=a=>k(a.url)?`<video id="project-main-media" controls autoplay loop muted>
      <source src="${a.url}" type="video/mp4">
      Votre navigateur ne prend pas en charge la lecture de vidéos MP4.
    </video>`:`<img id="project-main-media" src="${a.url}" alt="${a.caption}">`;document.addEventListener("DOMContentLoaded",()=>{var h,$;const a=document.getElementById("project-detail-root");if(!a)return;const d=document.body.dataset.projectId,s=i.findIndex(e=>e.id===d);if(s===-1){a.innerHTML=`
      <section class="container" style="padding:5rem 1.5rem; text-align:center;">
        <h1 class="section-title">Projet introuvable</h1>
        <p class="section-subtitle" style="margin-bottom:2rem;">Ce projet n'existe pas ou a été déplacé.</p>
        <a href="${c("projects.html")}" class="btn btn-primary">← Retour aux projets</a>
      </section>
    `;return}const t=i[s],g=L.find(e=>e.id===t.section),b=s>0?i[s-1]:i[i.length-1],u=s<i.length-1?i[s+1]:i[0],r=t.gallery&&t.gallery.length>0?t.gallery:[{url:t.image,caption:t.title}],j=i.filter(e=>e.section===t.section&&e.id!==t.id);let l=0;a.innerHTML=`
    <section class="project-detail-hero">
      <div class="container">
        <nav class="project-breadcrumb" aria-label="Fil d'Ariane">
          <a href="${c("index.html")}">Accueil</a>
          <span class="sep">/</span>
          <a href="${c("projects.html")}">Projets</a>
          ${g?`
            <span class="sep">/</span>
            <a href="${c("projects.html")}">${g.label.replace(/^[^\wÀ-ÿ]+\s*/,"")}</a>
          `:""}
          <span class="sep">/</span>
          <span style="color:var(--text-main);">${t.title}</span>
        </nav>

        <div class="project-detail-header">
          <div class="project-detail-meta">
            <div class="section-tag" style="margin-bottom:0;"><span class="dot"></span> ${t.category}</div>
            <span class="project-detail-badge">${t.badge}</span>
          </div>

          <h1 class="project-detail-title">${t.title}</h1>
          <p class="project-detail-desc">${t.description}</p>

          <div class="project-detail-actions">
            <a href="${c("projects.html")}" class="btn">← Tous les projets</a>
            ${t.pdfReport?`
              <a href="${t.pdfReport}" target="_blank" rel="noopener noreferrer" class="btn btn-amber">
                📄 Ouvrir le Rapport PDF
              </a>
            `:""}
            ${t.cadlabUrl?`
              <a href="${t.cadlabUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                🔗 Voir sur CADLAB.io
              </a>
            `:""}
            <button type="button" id="copy-project-link-btn" class="btn">
              🔗 Copier le lien
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="container project-detail-body">
      ${t.pdfReport?`
        <div class="project-banner-card amber">
          <div class="project-banner-top">
            <div>
              <div style="font-family:var(--font-sans); font-size:0.95rem; font-weight:700; color:var(--amber-glow);">📄 Rapport technique disponible</div>
              <div style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted); margin-top:0.15rem;">${t.pdfTitle}</div>
            </div>
            <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
              <button type="button" id="toggle-pdf-preview-btn" class="btn">
                👁 Afficher l'aperçu PDF
              </button>
              <a href="${t.pdfReport}" target="_blank" rel="noopener noreferrer" class="btn btn-amber">
                📥 Ouvrir / Télécharger
              </a>
            </div>
          </div>
          <iframe id="project-pdf-frame" class="project-pdf-frame" title="Aperçu ${t.pdfTitle}" data-src="${t.pdfReport}"></iframe>
        </div>
      `:""}

      <div class="project-gallery-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div style="font-family:var(--font-mono); font-size:0.78rem; color:var(--cyan-glow); font-weight:600; letter-spacing:0.5px;">
            GALERIE & MÉDIAS
          </div>
          <div id="gallery-counter" style="font-family:var(--font-mono); font-size:0.78rem; color:var(--text-dim);">
            1 / ${r.length}
          </div>
        </div>

        <div class="project-media-viewport" id="project-media-viewport">
          ${E(r[0])}
          ${r.length>1?`
            <button type="button" class="gallery-nav-btn prev" id="gallery-prev-btn" aria-label="Média précédent">‹</button>
            <button type="button" class="gallery-nav-btn next" id="gallery-next-btn" aria-label="Média suivant">›</button>
          `:""}
        </div>

        <div id="project-gallery-caption" class="project-gallery-caption">
          📌 ${r[0].caption}
        </div>

        ${r.length>1?`
          <div class="project-gallery-thumbs">
            ${r.map((e,n)=>`
              <button type="button" class="project-gallery-thumb ${n===0?"active":""}" data-idx="${n}" aria-label="Voir le média ${n+1}">
                ${k(e.url)?`
                  <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:rgba(0,240,255,0.12); color:var(--cyan-glow); font-size:1.35rem;">▶</div>
                `:`
                  <img src="${e.url}" alt="${e.caption}">
                `}
              </button>
            `).join("")}
          </div>
        `:""}
      </div>

      <div class="project-info-grid">
        <div class="project-info-panel">
          <h2 style="color:var(--cyan-glow);">⚙ Spécifications Techniques</h2>
          <div class="project-specs-list">
            ${Object.entries(t.specs).map(([e,n])=>`
              <div class="project-spec-box">
                <div class="label">${e}</div>
                <div class="value">${n}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="project-info-panel">
          <h2 style="color:var(--amber-glow);">❖ Composants, Stack & Matériel (BOM)</h2>
          <ul class="project-bom-list">
            ${t.bom.map(e=>`
              <li>
                <span class="bullet">❖</span>
                <span>${e}</span>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>

      <nav class="project-nav-footer" aria-label="Navigation entre projets">
        <a href="${m(b.id)}" class="project-nav-card prev">
          <span class="dir">← Projet précédent</span>
          <span class="name">${b.title}</span>
        </a>
        <a href="${m(u.id)}" class="project-nav-card next">
          <span class="dir">Projet suivant →</span>
          <span class="name">${u.title}</span>
        </a>
      </nav>

      ${j.length>0?`
        <div style="padding-top:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.5rem;">
            <h2 style="font-size:1.35rem; font-weight:800; color:var(--text-main);">
              Autres projets ${g?g.label.replace(/^[^\wÀ-ÿ]+\s*/,""):""}
            </h2>
            <a href="${c("projects.html")}" style="font-family:var(--font-mono); font-size:0.8rem; color:var(--cyan-glow); text-decoration:none;">
              Voir tous les projets →
            </a>
          </div>
          <div class="projects-grid">
            ${j.map(e=>`
              <div class="project-card">
                <a href="${m(e.id)}" class="project-card-link">
                  <div class="project-img-wrapper">
                    <img src="${e.image}" alt="${e.title}">
                    <div class="project-badge">${e.badge}</div>
                  </div>
                </a>
                <div class="project-body">
                  <div style="font-family:var(--font-mono); font-size:0.75rem; font-weight:600; color:var(--cyan-glow); margin-bottom:0.35rem; letter-spacing:0.5px;">
                    ${e.category.toUpperCase()}
                  </div>
                  <a href="${m(e.id)}" class="project-card-link">
                    <h3 class="project-title">${e.title}</h3>
                  </a>
                  <p class="project-desc">${e.description}</p>
                  <div class="project-actions">
                    <a href="${m(e.id)}" class="btn btn-primary" style="width:100%; justify-content:center;">
                      Voir le projet →
                    </a>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    </section>
  `;const p=e=>{l=(e+r.length)%r.length;const n=r[l],A=document.getElementById("project-media-viewport"),w=document.getElementById("project-gallery-caption"),x=document.getElementById("gallery-counter");if(A){const f=document.getElementById("project-main-media");f&&(f.outerHTML=E(n))}w&&(w.textContent=`📌 ${n.caption}`),x&&(x.textContent=`${l+1} / ${r.length}`),document.querySelectorAll(".project-gallery-thumb").forEach((f,I)=>{f.classList.toggle("active",I===l)})};r.length>1&&((h=document.getElementById("gallery-prev-btn"))==null||h.addEventListener("click",()=>p(l-1)),($=document.getElementById("gallery-next-btn"))==null||$.addEventListener("click",()=>p(l+1)),document.querySelectorAll(".project-gallery-thumb").forEach(e=>{e.addEventListener("click",()=>{const n=parseInt(e.getAttribute("data-idx"),10);p(n)})}),document.addEventListener("keydown",e=>{e.key==="ArrowLeft"&&p(l-1),e.key==="ArrowRight"&&p(l+1)}));const o=document.getElementById("copy-project-link-btn");o&&o.addEventListener("click",async()=>{const e=o.textContent;try{await navigator.clipboard.writeText(window.location.href),o.textContent="✓ Lien copié !",o.style.borderColor="var(--green-glow)",o.style.color="var(--green-glow)"}catch{o.textContent=window.location.href}setTimeout(()=>{o.textContent=e,o.style.borderColor="",o.style.color=""},2500)});const y=document.getElementById("toggle-pdf-preview-btn"),v=document.getElementById("project-pdf-frame");y&&v&&y.addEventListener("click",()=>{const e=v.classList.toggle("open");e&&!v.getAttribute("src")&&v.setAttribute("src",v.getAttribute("data-src")),y.textContent=e?"🙈 Masquer l'aperçu PDF":"👁 Afficher l'aperçu PDF"})});
//# sourceMappingURL=projectPage-5c61cdf9.js.map

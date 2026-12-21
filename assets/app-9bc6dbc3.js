import{e as f,p as b}from"./projectsData-cbfd2a26.js";const h=[{category:"Langages de Programmation & Frameworks",icon:"code",items:[{name:"C / C++ (C++17/20, STL, Template)",desc:"Développement firmware & logiciels temps réel"},{name:"Python (NumPy, PyTorch, OpenCV, Flask)",desc:"Scripting, MLOps, RAG & IA"},{name:"VHDL-2008 / FPGA (Quartus, ModelSim)",desc:"Conception logique sur FPGA Terasic DE10-Lite"},{name:"ROS2 (Humble / Foxy, Nodes, Pub/Sub, Actions)",desc:"Architecture robotique & perception embarquée"}]},{category:"Systèmes Embarqués, OS & Temps Réel",icon:"cpu",items:[{name:"Microcontrôleurs STM32 (Cortex-M4/M0) & ESP32",desc:"Drivers HAL, Low-level Drivers, Timers, DMA"},{name:"FreeRTOS & RTOS (Tâches, Mutex, Queues, Semaphores)",desc:"Ordonnancement temps réel & gestion mémoire"},{name:"Linux Embarqué & Yocto / Buildroot",desc:"Configuration Kernel, Device Tree, Systemd"},{name:"Plateformes NVIDIA Jetson (Orin / Xavier / Nano)",desc:"Accélération matériel CUDA & TensorRT"}]},{category:"IA, Vision par Ordinateur & MLOps",icon:"eye",items:[{name:"Perception & Traitement d'Image (OpenCV / CUDA)",desc:"Rectification Fisheye, Projection Radar, Stitching"},{name:"Deep Learning (PyTorch, TensorRT, YOLO, SAM-CL)",desc:"Détection d'objets & segmentation médicale DICOM"},{name:"CatBoost & Scikit-Learn MLOps",desc:"Pipelines de régression ML & déploiement Flask"},{name:"WebGPU & Modèles LLM / RAG",desc:"IA générative locale in-browser"}]},{category:"Validation, IVVQ & Normes Industrielles",icon:"shield",items:[{name:"Tests IVVQ & Bancs d'Essais",desc:"Validation sur engins industriels Manitou & bancs Equium"},{name:"Diagnostic & Métrologie",desc:"Oscilloscopes, Analyseurs logiques, Multimètres"},{name:"Norme Sécurité ISO26262 & Cycles Agile / Cycle V",desc:"Gestion des processus d'ingénierie"}]},{category:"Protocoles, Outils & CAO PCB",icon:"network",items:[{name:"UART, SPI, I2C, CAN, TCP/IP, UDP, Modbus, MQTT",desc:"Bus industriels & sans-fil"},{name:"KiCad (Conception Schématique + Routage PCB)",desc:"Cartes 4 couches & CAO électronique"},{name:"Git, Azure DevOps & Docker",desc:"Gestion de configuration & conteneurisation"},{name:"Supervision Qt Framework (C++ / Python)",desc:"Supervision & interfaces IHM"}]},{category:"Langues Parlées & Certifications",icon:"globe",items:[{name:"Français",desc:"Niveau C1 (Courant / Professionnel)"},{name:"Anglais",desc:"Niveau C1 (Avancé - TOEIC : 950 / 990)"},{name:"Arabe",desc:"Langue Maternelle"}]}],y=[{role:"Stage Ingénieure Systèmes Embarqués & Vision par Ordinateur",company:"MANITOU GROUP - Ancenis",period:"Avril 2026 - Septembre 2026 (6 mois)",highlights:["Contexte : Développement d'un système ADAS destiné aux engins industriels.","Développement de modules de perception artificielle sous ROS2 sur plateforme NVIDIA Jetson.","Implémentation de la rectification d'images fisheye et projection du nuage de points radars sur les images corrigées.","Intégration GPU avec CUDA & NVIDIA Jetson et développement d'algorithmes Deep Learning (Object Detection).","Campagnes d'essais et de validation sur engins industriels en conditions réelles. Gestion sous Git, Azure DevOps & Docker."]},{role:"Stage Ingénieure Systèmes Embarqués",company:"EQUIUM - Saint-Herblain",period:"Février 2025 - Juillet 2025 (6 mois)",highlights:["Contexte : Conception d'une carte électronique de contrôle-commande pour moteur linéaire (pompe à chaleur nouvelle génération).","Conception électronique complète de la carte : Schéma + Routage PCB sous KiCad.","Développement du firmware C sur STM32 (Drivers HAL) et algorithmes de commande sous FreeRTOS.","Création d'une IHM de supervision avec Qt Framework et intégration du protocole Modbus.","Activités IVVQ, essais en laboratoire, diagnostic aux oscilloscopes & analyseurs logiques selon la norme ISO26262."]},{role:"Stage Ingénieure Systèmes Embarqués",company:"CNRS - Institut Pascal, Clermont-Ferrand",period:"Avril 2024 - Août 2024 (4 mois)",highlights:["Contexte : Nœuds de communication satellitaire basse consommation (surveillance environnementale).","Développement du firmware embarqué sur microcontrôleur STM32 sous RTOS (C++).","Conception complète du PCB sous KiCad (Schéma + Routage) et intégration des interfaces UART & SPI.","Optimisation drastique de la consommation énergétique via les modes sleep basse consommation et lien KIM1 IoT satellitaire."]},{role:"Stage Développeuse Python & IoT",company:"INSIGHT SOLUTIONS - Rabat",period:"Juin 2023 - Août 2023 (2 mois)",highlights:["Contexte : Système IoT industriel pour le suivi en temps réel de production sur convoyeur automatisé.","Développement d'une application embarquée sur ESP32 / ESP8266 sous FreeRTOS.","Programmation de la transmission de données en temps réel via le protocole MQTT vers serveurs MySQL/PostgreSQL."]}],x=[{degree:"Master Intelligence Artificielle & Robotique",school:"Université Clermont Auvergne",period:"2025 - 2026",details:"Filtre de Kalman, Fusion Multi-capteurs, Systèmes Autonomes, Modélisation Robotique, Computer Vision"},{degree:"Diplôme d'Ingénieur - Systèmes Embarqués",school:"Polytech Clermont",period:"2023 - 2025",details:"Linux Embarqué, FreeRTOS, Architecture ARM/SoC, Conception PCB KiCad, IVVQ, VHDL"},{degree:"Diplôme d'Ingénieur - Génie Électrique",school:"École Hassania des Travaux Publics (EHTP)",period:"2021 - 2023",details:"Maintenance industrielle, Automates Programmables (PLC), Siemens TIA Portal, Électrotechnique"}];class C{constructor(t){this.overlay=document.getElementById(t),this.overlay&&(this.activeProject=null,this.activeGalleryIdx=0,this.init())}init(){this.attachEvents()}openModal(t){const s=f.find(d=>d.id===t);s&&(this.activeProject=s,this.activeGalleryIdx=0,this.render(),this.overlay.classList.add("active"))}closeModal(){this.overlay.classList.remove("active")}isMediaVideo(t){return t?t.endsWith(".mp4")||t.endsWith(".webm")||t.endsWith(".ogg"):!1}renderMediaElement(t){return this.isMediaVideo(t.url)?`<video id="gallery-main-media" controls autoplay loop muted style="max-width:100%; max-height:420px; width:auto; height:auto; object-fit:contain; display:block;">
        <source src="${t.url}" type="video/mp4">
        Votre navigateur ne prend pas en charge la lecture de vidéos MP4.
      </video>`:`<img id="gallery-main-media" src="${t.url}" alt="${t.caption}" style="max-width:100%; max-height:420px; width:auto; height:auto; object-fit:contain; display:block; transition:all 0.3s ease;">`}render(){if(!this.activeProject)return;const t=this.activeProject,s=t.gallery||[{url:t.image,caption:t.title}],d=s[this.activeGalleryIdx]||s[0];this.overlay.innerHTML=`
      <div class="modal-container">
        <button class="modal-close" id="modal-close-btn">&times;</button>
        
        <div style="font-family:var(--font-mono); font-size:0.75rem; font-weight:600; color:var(--cyan-glow); margin-bottom:0.35rem; letter-spacing:0.5px;">
          INSPECTEUR TECHNIQUE & GALERIE PROJET
        </div>
        <h2 style="font-size:1.75rem; margin-bottom:1.25rem; font-weight:800; color:var(--text-main); line-height:1.3;">${t.title}</h2>
        
        ${t.cadlabUrl?`
          <div style="background:rgba(56,189,248,0.06); border:1px solid var(--border-hover); border-radius:var(--radius-sm); padding:0.85rem 1.25rem; margin-bottom:1.25rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
            <div>
              <div style="font-family:var(--font-sans); font-size:0.88rem; font-weight:700; color:var(--cyan-glow);">🔗 DÉPÔT CADLAB.IO DISPONIBLE</div>
              <div style="font-size:0.82rem; color:var(--text-muted);">Schéma KiCad & Fichiers de Conception PCB en ligne</div>
            </div>
            <a href="${t.cadlabUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="text-decoration:none;">
              🔗 Voir sur CADLAB.io (Project #28685)
            </a>
          </div>
        `:""}

        ${t.pdfReport?`
          <div style="background:#fffbeb; border:1px solid var(--amber-border); border-radius:var(--radius-sm); padding:0.85rem 1.25rem; margin-bottom:1.25rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
            <div>
              <div style="font-family:var(--font-sans); font-size:0.88rem; font-weight:700; color:var(--amber-glow);">📄 RAPPORT TECHNIQUE DE PROJET DISPONIBLE</div>
              <div style="font-size:0.82rem; color:var(--text-muted);">${t.pdfTitle}</div>
            </div>
            <a href="${t.pdfReport}" target="_blank" rel="noopener noreferrer" class="btn btn-amber" style="text-decoration:none;">
              📥 Ouvrir le Rapport (PDF)
            </a>
          </div>
        `:""}

        <!-- Media Gallery Main Display -->
        <div style="display:flex; flex-direction:column; gap:1rem; margin-bottom:1.5rem;">
          <div id="media-viewport" style="border:1px solid var(--border-color); border-radius:var(--radius-sm); overflow:hidden; background:var(--bg-surface-soft); position:relative; min-height:300px; max-height:450px; display:flex; align-items:center; justify-content:center;">
            ${this.renderMediaElement(d)}
          </div>
          
          <div id="gallery-caption" style="font-family:var(--font-mono); font-size:0.82rem; color:var(--text-code); text-align:center; background:var(--bg-surface-soft); padding:0.6rem 1rem; border-radius:8px; border:1px solid var(--border-color);">
            📌 ${d.caption}
          </div>

          <!-- Thumbnails Selector if multiple items available -->
          ${s.length>1?`
            <div style="display:flex; gap:0.6rem; overflow-x:auto; padding-bottom:0.5rem;">
              ${s.map((a,l)=>`
                <button class="gallery-thumb-btn ${l===this.activeGalleryIdx?"active":""}" data-idx="${l}" style="border:${l===this.activeGalleryIdx?"2px solid var(--cyan-glow)":"1px solid var(--border-color)"}; border-radius:8px; overflow:hidden; width:85px; height:60px; flex-shrink:0; background:var(--bg-surface-soft); cursor:pointer; padding:0; transition:all 0.2s ease; position:relative;">
                  ${this.isMediaVideo(a.url)?`
                    <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:var(--cyan-subtle); color:var(--cyan-glow); font-size:1.2rem;">▶</div>
                  `:`
                    <img src="${a.url}" style="width:100%; height:100%; object-fit:cover;">
                  `}
                </button>
              `).join("")}
            </div>
          `:""}
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.5rem;">
          <div>
            <h4 style="font-family:var(--font-sans); color:var(--amber-glow); margin-bottom:0.6rem; font-size:0.9rem; font-weight:700;">COMPOSANTS & MATÉRIEL (BOM):</h4>
            <ul style="list-style:none; font-family:var(--font-mono); font-size:0.82rem; color:var(--text-muted); display:flex; flex-direction:column; gap:0.45rem;">
              ${t.bom.map(a=>`
                <li style="display:flex; align-items:center; gap:0.5rem;">
                  <span style="color:var(--cyan-glow);">❖</span> ${a}
                </li>
              `).join("")}
            </ul>
          </div>

          <div>
            <h4 style="font-family:var(--font-sans); color:var(--cyan-glow); margin-bottom:0.6rem; font-size:0.9rem; font-weight:700;">SPÉCIFICATIONS TECHNIQUES:</h4>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; font-family:var(--font-mono); font-size:0.75rem;">
              ${Object.entries(t.specs).map(([a,l])=>`
                <div style="background:var(--bg-surface-soft); border:1px solid var(--border-color); padding:0.5rem 0.65rem; border-radius:6px;">
                  <div style="color:var(--text-dim);">${a}:</div>
                  <div style="color:var(--text-main); font-weight:600;">${l}</div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `,document.getElementById("modal-close-btn").addEventListener("click",()=>this.closeModal()),document.querySelectorAll(".gallery-thumb-btn").forEach(a=>{a.addEventListener("click",()=>{const l=parseInt(a.getAttribute("data-idx"),10);this.activeGalleryIdx=l;const c=s[l],u=document.getElementById("media-viewport"),m=document.getElementById("gallery-caption");u&&c&&(u.innerHTML=this.renderMediaElement(c)),m&&c&&(m.textContent=`📌 ${c.caption}`),document.querySelectorAll(".gallery-thumb-btn").forEach(r=>{r.style.border="1px solid var(--border-color)"}),a.style.border="2px solid var(--cyan-glow)"})})}attachEvents(){this.overlay.addEventListener("click",t=>{t.target===this.overlay&&this.closeModal()})}}document.addEventListener("DOMContentLoaded",()=>{const g=new C("modal-overlay"),t=e=>`/Fatima_Elkhadiri_Portfolio/projects/${e}.html`,s=e=>`
    <div class="project-card">
      <a href="${t(e.id)}" class="project-card-link">
        <div class="project-img-wrapper">
          <img src="${e.image}" alt="${e.title}">
          <div class="project-badge">${e.badge}</div>
        </div>
      </a>
      <div class="project-body">
        <div style="font-family:var(--font-mono); font-size:0.75rem; font-weight:600; color:var(--cyan-glow); margin-bottom:0.35rem; letter-spacing:0.5px;">
          ${e.category.toUpperCase()}
        </div>
        <a href="${t(e.id)}" class="project-card-link">
          <h3 class="project-title">${e.title}</h3>
        </a>
        <p class="project-desc">${e.description}</p>
        
        <div class="project-specs">
          ${Object.entries(e.specs).map(([o,n])=>`
            <div class="spec-item">
              <span class="spec-label">${o}:</span>
              <span class="spec-val">${n}</span>
            </div>
          `).join("")}
        </div>

        <div class="project-actions" style="flex-direction:column; gap:0.5rem;">
          <a href="${t(e.id)}" class="btn btn-primary" style="width:100%; justify-content:center; text-decoration:none;">
            🔍 Voir la page du projet (${e.gallery?e.gallery.length:1} média${(e.gallery?e.gallery.length:1)>1?"s":""}) →
          </a>
          ${e.cadlabUrl?`
            <a href="${e.cadlabUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-amber" style="width:100%; justify-content:center; text-decoration:none; font-size:0.8rem;">
              🔗 Voir sur CADLAB.io
            </a>
          `:""}
          ${e.pdfReport?`
            <a href="${e.pdfReport}" target="_blank" rel="noopener noreferrer" class="btn btn-amber" style="width:100%; justify-content:center; text-decoration:none; font-size:0.8rem;">
              📄 Rapport PDF (${e.pdfTitle})
            </a>
          `:""}
        </div>
      </div>
    </div>
  `,d=document.getElementById("featured-projects-grid");if(d){const e=f.filter(o=>["adas-jetson-vision","equium-linear-motor","esp32-c3-iot-pcb"].includes(o.id));d.innerHTML=e.map(o=>s(o)).join(""),document.querySelectorAll(".open-pcb-btn").forEach(o=>{o.addEventListener("click",()=>{const n=o.getAttribute("data-project");g.openModal(n)})})}const a=(e="all")=>{const o=document.getElementById("projects-container");if(!o)return;let n=b.filter(i=>i.id!=="all");e!=="all"&&(n=n.filter(i=>i.id===e)),o.innerHTML=n.map(i=>{const p=f.filter(v=>v.section===i.id);return p.length===0?"":`
        <div class="project-subsection" style="display:flex; flex-direction:column; gap:1.5rem;">
          <div style="border-left:4px solid var(--cyan-glow); padding:0.95rem 1.35rem; background:#ffffff; border-radius:0 10px 10px 0; border:1px solid var(--border-color); border-left-width:4px; box-shadow:var(--card-shadow);">
            <h3 style="font-family:var(--font-sans); font-size:1.3rem; font-weight:800; color:var(--text-main); display:flex; align-items:center; gap:0.5rem; margin-bottom:0.25rem;">
              ${i.title} <span style="font-size:0.85rem; color:var(--text-dim); font-weight:400; font-family:var(--font-mono);">(${p.length} projet${p.length>1?"s":""})</span>
            </h3>
            <p style="font-size:0.9rem; color:var(--text-muted); margin:0; line-height:1.5;">${i.desc}</p>
          </div>

          <div class="projects-grid">
            ${p.map(v=>s(v)).join("")}
          </div>
        </div>
      `}).join(""),document.querySelectorAll(".open-pcb-btn").forEach(i=>{i.addEventListener("click",()=>{const p=i.getAttribute("data-project");g.openModal(p)})})};if(document.getElementById("projects-container")){a("all");const e=document.querySelectorAll(".project-tab-btn");e.forEach(o=>{o.addEventListener("click",()=>{const n=o.getAttribute("data-section");e.forEach(i=>{i.classList.remove("active"),i.style.background="#ffffff",i.style.color="var(--text-muted)",i.style.borderColor="var(--border-color)"}),o.classList.add("active"),o.style.background="var(--cyan-glow)",o.style.color="var(--on-accent)",o.style.borderColor="var(--cyan-glow)",a(n)})})}const l=document.getElementById("skills-matrix-grid");l&&(l.innerHTML=h.map(e=>`
      <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.5rem; backdrop-filter:var(--glass-backdrop); box-shadow:var(--card-shadow);">
        <h3 style="font-family:var(--font-sans); font-size:1.05rem; font-weight:700; color:var(--cyan-glow); margin-bottom:1.25rem; display:flex; align-items:center; gap:0.5rem;">
          <span style="color:var(--amber-glow);">❖</span> ${e.category}
        </h3>
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          ${e.items.map(o=>`
            <div style="background:var(--bg-surface-soft); border:1px solid var(--border-color); border-radius:8px; padding:0.65rem 0.9rem;">
              <div style="font-family:var(--font-sans); font-size:0.9rem; font-weight:700; color:var(--text-main); display:flex; align-items:center; gap:0.4rem;">
                <span style="color:var(--green-glow);">✓</span> ${o.name}
              </div>
              <div style="font-size:0.8rem; color:var(--text-muted); margin-top:0.25rem; padding-left:1.1rem; line-height:1.4;">
                ${o.desc}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `).join(""));const c=document.getElementById("timeline-container");c&&(c.innerHTML=y.map((e,o)=>`
      <div style="position:relative; padding-left:2.5rem; margin-bottom:2.5rem;">
        <div style="position:absolute; left:0; top:4px; width:12px; height:12px; border-radius:50%; background:var(--cyan-glow); border:2px solid var(--bg-primary);"></div>
        ${o!==y.length-1?'<div style="position:absolute; left:5px; top:18px; bottom:-30px; width:2px; background:rgba(15,41,74,0.2);"></div>':""}
        
        <div style="font-family:var(--font-mono); font-size:0.8rem; color:var(--cyan-glow); margin-bottom:0.25rem; font-weight:600;">${e.period}</div>
        <h3 style="font-size:1.2rem; font-weight:700; color:var(--text-main);">${e.role} <span style="color:var(--text-muted); font-size:0.95rem; font-weight:400;">@ ${e.company}</span></h3>
        
        <ul style="margin-top:0.75rem; display:flex; flex-direction:column; gap:0.45rem; color:var(--text-muted); font-size:0.92rem; padding-left:1.2rem; line-height:1.55;">
          ${e.highlights.map(n=>`<li>${n}</li>`).join("")}
        </ul>
      </div>
    `).join(""));const u=document.getElementById("education-container");u&&(u.innerHTML=x.map(e=>`
      <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.35rem; backdrop-filter:var(--glass-backdrop); box-shadow:var(--card-shadow);">
        <div style="font-family:var(--font-mono); font-size:0.8rem; color:var(--amber-glow); font-weight:600;">${e.period}</div>
        <h4 style="font-size:1.1rem; font-weight:700; color:var(--text-main); margin:0.35rem 0 0.2rem 0;">${e.degree}</h4>
        <div style="color:var(--cyan-glow); font-family:var(--font-sans); font-size:0.88rem; font-weight:600; margin-bottom:0.5rem;">${e.school}</div>
        <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.5;">${e.details}</p>
      </div>
    `).join(""));const m=document.getElementById("hex-contact-form"),r=document.getElementById("contact-submit-btn");m&&r&&m.addEventListener("submit",async e=>{e.preventDefault();const o=r.textContent;r.textContent="⏳ Envoi du message en cours...",r.disabled=!0;const n=new FormData(m);try{(await(await fetch("https://api.web3forms.com/submit",{method:"POST",body:n})).json()).success?(r.textContent="✓ MESSAGE TRANSMIS À FATIMA (REÇU SUR GMAIL) !",r.style.background="var(--green-glow)",r.style.borderColor="var(--green-glow)",r.style.color="#ffffff",m.reset(),setTimeout(()=>{r.textContent=o,r.style.background="",r.style.borderColor="",r.style.color="",r.disabled=!1},4e3)):(r.textContent="❌ Erreur d'envoi. Veuillez réespayer.",r.disabled=!1)}catch{r.textContent="❌ Erreur de connexion réseau.",r.disabled=!1}})});
//# sourceMappingURL=app-9bc6dbc3.js.map

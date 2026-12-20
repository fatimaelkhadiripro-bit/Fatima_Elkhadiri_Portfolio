const getUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const projectSections = [
  { id: "all", label: "⚡ Tous les Projets" },
  { id: "electronics", label: "🔌 Électronique & PCB", title: "Projets Électronique & CAO PCB", desc: "Conception électronique de cartes, routage PCB KiCad multi-couches, firmware C/STM32, VHDL/FPGA & gestion d'énergie." },
  { id: "ai-vision", label: "🧠 IA, MLOps & Vision", title: "Projets IA, MLOps & Vision Embarquée", desc: "Modèles de régression CatBoost & MLOps, perception ADAS sur NVIDIA Jetson/ROS2, segmentation médicale PyTorch & studio LLM local WebGPU/RAG." },
  { id: "robotics", label: "🤖 Robotique & Automatique", title: "Projets Robotique Humanoïde & Autonome", desc: "Commande cinématique, modélisation géométrique et perception temps réel sur plateforme robotique humanoïde Pepper." }
];

export const embeddedProjects = [
  // SECTION 1: ÉLECTRONIQUE (ELECTRONICS)
  {
    id: "esp32-c3-iot-pcb",
    section: "electronics",
    title: "Carte IoT Sur-Mesure ESP32-C3 & Gestion d'Énergie TP4056",
    category: "Électronique PCB & IoT",
    badge: "KiCad & ESP32-C3",
    image: getUrl("images/esp32_c3_iot_pcb_schematic.png"),
    description: "Conception complète d'un PCB sur-mesure pour application IoT autonome basée sur le SoC ESP32-C3-02 (Wi-Fi & BLE). Gestion d'énergie intégrée avec chargeur Li-Ion TP4056 (USB-C), capteurs BME280 / lumière / son, mémoire Flash SPI et stockage MicroSD.",
    specs: {
      MCU: "ESP32-C3-02 (Wi-Fi / BLE)",
      Power: "TP4056 Li-Ion + USB-C",
      Sensors: "BME280, Lumière & Son",
      Storage: "Flash W25Q32 + MicroSD SPI",
      Display: "OLED I2C Interface",
      EDA: "KiCad 9.0 (CAO PCB)"
    },
    bom: [
      "SoC ESP32-C3-MINI-1 / ESP32-C3-02 (Wi-Fi & BLE)",
      "Chargeur Batterie Li-Ion TP4056 avec Régulation Thermique",
      "Convertisseur USB-UART CP2102N & Protection USBLC6-2SC6",
      "Mémoire Flash SPI W25Q32JVSSIQ & Lecteur MicroSD GSD090012SEU",
      "Capteur Environnemental BME280 (Température, Humidité, Pression)",
      "Connecteur USB-C & Circuit d'Alimentation Régulée LDO 3.3V"
    ],
    gallery: [
      { url: getUrl("images/esp32_c3_iot_pcb_schematic.png"), caption: "Schéma Électronique KiCad 9.0 : Convertisseur USB-UART CP2102N, Microcontrôleur ESP32-C3-02, Mémoire Flash SPI & Interface Carte MicroSD" }
    ]
  },
  {
    id: "equium-linear-motor",
    section: "electronics",
    title: "Carte Électronique de Contrôle-Commande & Routage PCB KiCad",
    category: "Électronique & Firmware STM32",
    badge: "Equium / KiCad & C",
    image: getUrl("images/equium_pcb_3d.png"),
    description: "Conception complète de la carte de pilotage d'un moteur linéaire pour pompe à chaleur nouvelle génération. Schéma & routage PCB 4-couches sous KiCad, firmware C (Drivers HAL STM32), FreeRTOS et IHM de supervision Qt.",
    specs: {
      MCU: "STM32F4 / ARM Cortex-M4",
      EDA: "KiCad 8.0 (CAO PCB)",
      Protocol: "Modbus RTU / RS485",
      Safety: "ISO 26262 Compliant"
    },
    bom: [
      "Microcontrôleur STM32F407VGT6",
      "Drivers MOSFET H-Bridge Haute Puissance",
      "Capteurs de Courant Effet Hall",
      "Transceiver RS485 / Modbus",
      "Régulateurs DC-DC Haute Efficacité"
    ],
    gallery: [
      { url: getUrl("images/equium_pcb_3d.png"), caption: "Vue 3D Carte Principale Equium Drive Motor A6" },
      { url: getUrl("images/equium_control_diagram.png"), caption: "Diagramme Algorithmique de Commande du Moteur Linéaire (Asservissement Position/Courant)" },
      { url: getUrl("images/equium_kicad_layout.png"), caption: "Routage PCB KiCad - Pistes de Cuivre & SOT23" },
      { url: getUrl("images/equium_sensor_board.png"), caption: "Vue 3D Carte Fille Capteurs & Connecteur U1/U2" },
      { url: getUrl("images/equium_qt_dashboard.png"), caption: "IHM de Contrôle & Supervision Développée en C++/Qt" }
    ]
  },
  {
    id: "satellite-iot-node",
    section: "electronics",
    title: "Nœuds Satellitaires IoT Ultra-Basse Consommation",
    category: "IoT Satellitaire & PCB",
    badge: "CNRS Institut Pascal",
    image: getUrl("images/sat_field_deployment.jpg"),
    description: "Nœuds de communication satellitaire autonomes pour la surveillance environnementale (lac/tourbière, Projet ANR SPAGNETO). Conception PCB KiCad, carte STM32 Nucleo, alimentation solaire/batterie, modem Kinéis & portail ARGOS.",
    specs: {
      MCU: "STM32L073RZ (Nucleo 64)",
      Link: "Modem Satellitaire Kinéis / ARGOS",
      Buses: "UART, SPI, I2C, ADC Monitoring",
      Power: "Panneau Solaire + Chargeur Li-Ion"
    },
    bom: [
      "Carte STM32 Nucleo-64 (STM32L073RZ)",
      "Modem Transmetteur Satellitaire Kinéis",
      "Capteur de Température Thermo 3 Click (I2C)",
      "Capteur GPS UART & MicroSD SPI Click",
      "Chargeur Batterie BQ24210 & Protection ESD TPD4S014"
    ],
    pdfReport: getUrl("docs/Rapport_de_stage_LPCA.pdf"),
    pdfTitle: "Rapport_de_stage_LPCA.pdf",
    gallery: [
      { url: getUrl("images/sat_field_deployment.jpg"), caption: "Station de Mesure & Nœud Satellitaire Déployé en Condition Réelle (Boîtier IP67 sur Lac / Tourbière - Projet ANR SPAGNETO)" },
      { url: getUrl("images/sat_hardware_architecture.png"), caption: "Architecture Matérielle Globale (STM32L073RZ, Modem Kinéis, Capteurs I2C/GPS/SPI SD & Diviseur de Tension Batterie)" },
      { url: getUrl("images/sat_usb_protection_schematic.png"), caption: "Schéma KiCad : Connecteur USB & Puce de Protection ESD TPD4S014DSQR" },
      { url: getUrl("images/sat_battery_charger_schematic.png"), caption: "Schéma KiCad : Gestion d'Alimentation Solaire / USB & Chargeur Batterie Li-Ion BQ24210" },
      { url: getUrl("images/sat_argos_portal.png"), caption: "Portail Web ARGOS / Kinéis : Suivi des Passages Satellites, Prédictions & Azimut" }
    ]
  },
  {
    id: "fpga-imu-processor",
    section: "electronics",
    title: "Centrale Inertielle (IMU) sur FPGA en VHDL",
    category: "VHDL & FPGA Hardware",
    badge: "VHDL / FPGA",
    image: getUrl("images/fpga_de10_lite_imu.png"),
    description: "Conception et implémentation complète en VHDL d'un processeur dédié au traitement rapide des données d'une centrale inertielle 9-axes (Accéléromètre, Gyroscope, Magnétomètre) sur carte Terasic DE10-Lite.",
    specs: {
      Language: "VHDL-2008",
      Hardware: "FPGA Terasic DE10-Lite (MAX 10)",
      Interface: "SPI Master Hardware",
      Filter: "Fixed-Point Math Pipeline"
    },
    bom: [
      "Carte de Développement FPGA Terasic DE10-Lite",
      "Capteur IMU 9-Axes MPU-9250 / SPI",
      "Afficheurs 7-Séquences LED & Switches"
    ],
    gallery: [
      { url: getUrl("images/fpga_de10_lite_imu.png"), caption: "Test & Démonstration du Processeur VHDL sur Carte FPGA Terasic DE10-Lite (Affichage 7-Séquences des Mesures Angle/Accélération IMU)" }
    ]
  },

  // SECTION 2: IA, MLOPS & VISION PAR ORDINATEUR (AI & COMPUTER VISION)
  {
    id: "airbnb-price-prediction",
    section: "ai-vision",
    title: "Airbnb Price Prediction - Prédiction de Prix par Machine Learning Full-Stack",
    category: "Machine Learning & MLOps",
    badge: "CatBoost & Flask / Scikit-Learn",
    image: getUrl("images/airbnb_price_prediction_app.png"),
    description: "Projet Machine Learning full-stack prédisant le prix optimal par nuitée d'une annonce Airbnb. Traitement d'un jeu de données réel de plus de 100 000 annonces réparties sur 6 métropoles américaines (NYC, LA, SF, DC, Chicago, Boston). Évaluation comparative de 7 modèles de régression (Linear, Lasso, Ridge, ElasticNet, Random Forest, Gradient Boosting, CatBoost). Modèle CatBoost retenu (R² = 0.70), sérialisé sous format Pickle et déployé via une application web Flask interactive.",
    specs: {
      Dataset: "100,000+ Listings (6 US Cities)",
      BestModel: "CatBoost Regressor (R² = 0.70)",
      ModelsTested: "7 Regressors (Random Forest, CatBoost...)",
      Pipeline: "Custom Scikit-Learn Preprocessing",
      WebStack: "Flask RESTful API + Frontend UI",
      Inference: "Real-time Serialized Pickle Model"
    },
    bom: [
      "Algorithme Gradient Boosting CatBoost Regressor (Score R² = 0.70)",
      "Pipeline Scikit-Learn de Prétraitement (Imputer, Encoder, Scaler)",
      "Jeu de Données 100k+ Annonces Airbnb (NYC, LA, SF, DC, Boston, Chicago)",
      "Application Web Backend Flask Python & Modèle Sérialisé Pickle",
      "Interface Utilisateur Interactive de Saisie des Caractéristiques & Inférence Temps Réel"
    ],
    gallery: [
      { url: getUrl("images/airbnb_price_prediction_app.png"), caption: "Interface Web Flask Airbnb Price Prediction : Saisie des Caractéristiques du Logement & Inférence ML en Temps Réel" }
    ]
  },
  {
    id: "adas-jetson-vision",
    section: "ai-vision",
    title: "Perception ADAS & Vision Embarquée sur Engins Industriels",
    category: "ROS2 & NVIDIA Jetson",
    badge: "Manitou Group / ROS2",
    image: getUrl("images/manitou_adas_fov_coverage.png"),
    description: "Système de perception artificielle et sécurité ADAS. Traitement d'images fisheye avec rectification géométrique, projection du nuage de points radars et détection d'objets par Deep Learning accéléré sous CUDA.",
    specs: {
      Platform: "NVIDIA Jetson Orin / Xavier",
      Framework: "ROS2 Humble / C++20",
      Accelerate: "NVIDIA CUDA / TensorRT",
      Sensors: "Fisheye Cam + Radar"
    },
    bom: [
      "NVIDIA Jetson Embedded AI Board",
      "Wide-Angle Automotive Fisheye Camera",
      "Industrial FMCW Radar Module",
      "CAN-Bus Interface Shield",
      "Docker Container Environment"
    ],
    gallery: [
      { url: getUrl("images/manitou_adas_fov_coverage.png"), caption: "Couverture des Zones de Détection (FOV Caméras Fisheye & Radars FMCW) et Sécurité Piétons sur Engin Manitou" },
      { url: getUrl("images/simplescreenrecorder-2026-07-21_16.11.03.mp4"), caption: "🎥 Démonstration Vidéo : Perception ADAS, Rectification Fisheye & Stitching" }
    ]
  },
  {
    id: "liver-segmentation-dl",
    section: "ai-vision",
    title: "Segmentation du Foie Humain par Apprentissage Continu",
    category: "Deep Learning & MLOps",
    badge: "PyTorch & Medical AI",
    image: getUrl("images/liver_segmentation_prediction.png"),
    description: "Outil d'IA médicale pour la chirurgie mini-invasive du cancer. Segmentation automatique des images et vidéos laparoscopiques du foie (format DICOM, SAM-CL, S3R, Docker, PyTorch).",
    specs: {
      Framework: "PyTorch / Docker",
      Models: "SAM-CL, S3R Continual",
      Formats: "Medical DICOM / CT Scans",
      Application: "Chirurgie Laparoscopique"
    },
    bom: [
      "Stack PyTorch CUDA MLOps",
      "SAM-CL Segment Anything Model",
      "Lecteur Imagerie DICOM 3.0",
      "Conteneur Docker Portable"
    ],
    pdfReport: getUrl("docs/Rapport_Continual_Learning_Liver_Segmentation.pdf"),
    pdfTitle: "Rapport_Continual_Learning_Liver_Segmentation.pdf",
    gallery: [
      { url: getUrl("images/liver_segmentation_prediction.png"), caption: "Résultat de Segmentation Laparoscopique du Foie : Image Originale (Vidéo Laparoscopique), Vérité Terrain (Ground Truth) & Prédiction du Modèle Deep Learning (SAM-CL / PyTorch)" }
    ]
  },
  {
    id: "aura-local-llm-studio",
    section: "ai-vision",
    title: "AURA Local LLM Studio - Studio d'IA Générative Local & RAG",
    category: "IA Générative, WebGPU & MLOps",
    badge: "WebGPU / Ollama & Python",
    image: getUrl("images/aura_llm_studio_app.png"),
    description: "Application web privée et haute performance conçue pour exécuter des modèles de langage (LLM) à 100% en local sans aucune dépendance cloud. Architecture multi-moteurs (Python natif, WebGPU navigateur & Ollama), moteur RAG (Retrieval-Augmented Generation) pour la recherche sémantique sur documents PDF/code avec citations de pages, télémétrie en temps réel (tok/s, latence), rendu Markdown/LaTeX, dictée vocale et synthèse audio.",
    specs: {
      Architecture: "Multi-Engine (WebGPU, Ollama, Python)",
      RAG: "In-Browser RAG (PDF & Code Citations)",
      Privacy: "100% Local & Privacy-First (0 Cloud)",
      Telemetry: "Real-time Metrics (tok/s & Latency)",
      Audio: "Voice Dictation & Text-to-Speech",
      Interface: "Dark Glassmorphism & LaTeX Math"
    },
    bom: [
      "Moteur In-Browser WebGPU & WebLLM (LLaMA / Mistral / Gemma)",
      "Serveur Backend Python FastAPI & Service Local Ollama",
      "Moteur de Recherche Sémantique RAG & Vector Embeddings",
      "Module de Rendu LaTeX MathJax & Highlighting Code Prism.js",
      "Interface Voice-to-Text & Synthesizer Text-to-Speech Web Speech API",
      "Bibliothèque de Prompt Templates & Télémétrie en Temps Réel"
    ],
    gallery: [
      { url: getUrl("images/aura_llm_studio_app.png"), caption: "Interface AURA LLM Studio : Studio d'IA Générative Local, Moteur Python Local & Télémétrie" }
    ]
  },

  // SECTION 3: ROBOTIQUE (ROBOTICS)
  {
    id: "pepper-robot-imitation",
    section: "robotics",
    title: "Imitation des Gestes Humains par Robot Humanoïde Pepper",
    category: "Robotique Humanoïde & Vision",
    badge: "Robot Pepper / Perception",
    image: getUrl("images/pepper_robot_test_miroir.png"),
    description: "Application d'imitation des gestes humains en temps réel pour le robot humanoïde Pepper. Modélisation géométrique des membres, chaîne de perception (pose estimation) et commande en coordonnées articulaires (prise d'un objet).",
    specs: {
      Robot: "Pepper Humanoid Platform",
      Pipeline: "Perception & Kinematics",
      Control: "Real-time Joint Control",
      Math: "Inverse Kinematics (IK)"
    },
    bom: [
      "Robot Humanoïde Aldebaran Pepper",
      "Caméras 3D de Perception",
      "Serveur de Calcul Cinématique"
    ],
    pdfReport: getUrl("docs/Rapport_projet_Miroir_Pepper_GE5A.pdf"),
    pdfTitle: "Rapport_projet_Miroir_Pepper_GE5A.pdf",
    gallery: [
      { url: getUrl("images/pepper_robot_test_miroir.png"), caption: "Test Miroir Pepper & Prise d'un Objet : Suivi de Squelette / Pose Humaine en Temps Réel et Commande Articulaire du Robot Pepper" }
    ]
  }
];

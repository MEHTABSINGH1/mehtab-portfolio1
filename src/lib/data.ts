// Single source of truth for portfolio content (from Mehtab_Singh_Resume_Google_SR_v2).
// Edit here: the page sections and the AI assistant both read from this file.

export const profile = {
  name: "Mehtab Singh",
  role: "AI/ML Engineer & Researcher",
  location: "Amritsar, Punjab, India",
  email: "msrandhawa760@gmail.com",
  github: "https://github.com/MEHTABSINGH1",
  linkedin: "https://www.linkedin.com/in/mehtab-singh277",
  resume: "/resume/Mehtab_Singh_Resume.pdf",
  status: "Incoming M.Tech, Data Science & AI · IIIT Dharwad",
  roles: ["AI/ML Engineer", "Multilingual NLP Researcher", "Graph ML & Routing", "Robust Computer Vision"],
  interests: ["Multilingual NLP & LLM adaptation", "Graph Neural Networks", "Robust Computer Vision", "AI for Social Good"],
  summary:
    "AI/ML engineer moving into research. I run careful, reproducible experiments — multi-seed runs, tuned baselines and significance tests — on problems that matter for India: low-resource Indic languages, road-network routing and crop-disease detection in the field.",
};

export const stats = [
  { value: "3", label: "Research studies" },
  { value: "3", label: "Internships" },
  { value: "IIT", label: "Ropar AI minor" },
  { value: "IIIT", label: "Dharwad M.Tech" },
];

export const experience = [
  {
    role: "AI/ML Intern — Networks, Mobility & Digitization",
    company: "Bharti Airtel Ltd.",
    period: "Jul 2025 – Oct 2025",
    points: [
      "Built a geospatial pipeline (GeoPandas, Folium) computing distances between FAT and DSL nodes for Fiber-to-the-Home network planning on real telecom infrastructure data.",
      "Modelled the network as a graph and applied Dijkstra, A* and BFS for node-to-node routing; trained Regression, Random Forest and SVM models on node and location features.",
    ],
    tags: ["GeoPandas", "Folium", "Graph algorithms", "Scikit-learn"],
  },
  {
    role: "Python, AI/ML & Data Science Intern",
    company: "Croma Campus Pvt. Ltd.",
    period: "Jun 2025 – Dec 2025",
    points: [
      "Built supervised-learning pipelines and benchmarked Logistic Regression, SVM, KNN, Decision Tree and Random Forest under one evaluation protocol.",
    ],
    tags: ["Pandas", "NumPy", "Scikit-learn"],
  },
  {
    role: "Python & AI/ML Intern",
    company: "Solitaire Infosys Pvt. Ltd.",
    period: "Jun 2024 – Jul 2024",
    points: ["Wrote preprocessing and EDA scripts (NumPy, Pandas) and applied regression and classification models with scikit-learn."],
    tags: ["Python", "EDA", "Scikit-learn"],
  },
];

export type Research = {
  title: string;
  area: string;
  summary: string;
  findings: string[];
  metrics: { value: string; label: string }[];
  tags: string[];
  code: string;
  report: string;
  accent: string;
};

export const research: Research[] = [
  {
    title: "Parameter-Efficient Adaptation of Multilingual Models for Low-Resource Indic Languages",
    area: "Multilingual NLP",
    summary:
      "LoRA vs. full fine-tuning for topic classification in Punjabi, Hindi, Kannada and Urdu (SIB-200) with MuRIL, IndicBERT-v2 and XLM-R — 204 runs, 3 seeds, dev-tuned learning rates and paired-bootstrap significance tests.",
    findings: [
      "LoRA matched full fine-tuning within 0.5 macro-F1 (no significant gap, p ≥ 0.37) while training 0.11% of parameters with 2.0× less GPU memory — but trailed by 10.3 points with only 50 labelled examples; the gap closed from 200.",
      "Zero-shot transfer into Punjabi is nearly lossless (85.8 from Hindi or English vs. 86.2 in-language); the Hindi→Urdu script change costs only 1.5 points.",
      "Diagnosed a majority-class collapse caused by MuRIL's near-constant [CLS] pooler (cosine 0.999) and fixed it with mean pooling.",
    ],
    metrics: [
      { value: "0.11%", label: "params trained" },
      { value: "2.0×", label: "less GPU memory" },
      { value: "204", label: "runs" },
    ],
    tags: ["PyTorch", "Hugging Face PEFT", "LoRA", "MuRIL", "XLM-R"],
    code: "https://github.com/MEHTABSINGH1/indic-peft-study",
    report: "https://github.com/MEHTABSINGH1/indic-peft-study/blob/main/report/indic_peft_report.pdf",
    accent: "from-violet-400/30 to-fuchsia-400/5",
  },
  {
    title: "When Do Learned A* Heuristics Pay Off? A Study on Indian Road Networks",
    area: "Graph ML",
    summary:
      "Extends my Airtel routing work: MLP, GraphSAGE and GAT heuristics (PyTorch Geometric) vs. straight-line A* and ALT on OpenStreetMap graphs of 8 Indian cities with travel time and one-way streets — equal preprocessing budgets, 4 unseen test cities, 3,600 queries.",
    findings: [
      "Zero-shot learned heuristics cut A* node expansions 5× (0.20×, ~1% longer routes) and beat a calibrated constant at equal route quality (16–22% fewer).",
      "On 134k-node city-scale graphs, fine-tuned models expand 33% fewer nodes than 16-landmark ALT.",
      "Showed GNNs add nothing over a plain MLP heuristic.",
    ],
    metrics: [
      { value: "5×", label: "fewer expansions" },
      { value: "33%", label: "fewer than ALT" },
      { value: "8", label: "Indian cities" },
    ],
    tags: ["PyTorch Geometric", "GraphSAGE", "GAT", "OSMnx", "A*"],
    code: "https://github.com/MEHTABSINGH1/gnn-astar-heuristics",
    report: "https://github.com/MEHTABSINGH1/gnn-astar-heuristics/blob/main/report/gnn_astar_report.pdf",
    accent: "from-cyan-400/30 to-emerald-400/5",
  },
  {
    title: "Robustness of CNNs vs. Vision Transformers for Crop-Disease Detection under Distribution Shift",
    area: "Robust Computer Vision",
    summary:
      "ResNet-50, DeiT-S and self-supervised ViT (DINO) trained on lab images (PlantVillage) and tested on field photos of the same 27 classes (PlantDoc), leaf-disjoint and de-duplicated: accuracy fell from 96–98% to 18–26%.",
    findings: [
      "Designed a leaf background-swap augmentation recovering +7.5–8.7 points for every model (p < 0.001).",
      "ViT beat CNN by 3.5–4.7 points; lab-fitted temperature scaling made field calibration worse (ECE up to 56%).",
      "Analysed failures with Grad-CAM and test-time adaptation (TENT).",
    ],
    metrics: [
      { value: "72–79", label: "pt lab→field drop" },
      { value: "+8.7", label: "pts recovered" },
      { value: "27", label: "disease classes" },
    ],
    tags: ["PyTorch", "timm", "ViT / DINO", "Grad-CAM", "TENT"],
    code: "https://github.com/MEHTABSINGH1/crop-disease-robustness",
    report: "https://github.com/MEHTABSINGH1/crop-disease-robustness/blob/main/report/crop_shift_report.pdf",
    accent: "from-emerald-400/30 to-lime-400/5",
  },
];

export const projects = [
  {
    title: "Invoice Expense Classification NLP API",
    description: "NLP service that classifies invoice line items into expense categories, served with FastAPI, containerised with Docker and tested with pytest.",
    tags: ["NLP", "FastAPI", "Docker", "pytest"],
    link: "https://github.com/MEHTABSINGH1/Invoice-Expense-Classification-ML",
  },
  {
    title: "Reproducible MLOps Batch Pipeline",
    description: "Reproducible batch pipeline for generating trading signals, with configuration, logging and deterministic runs.",
    tags: ["MLOps", "Python", "Reproducibility"],
    link: "https://github.com/MEHTABSINGH1/mlops-trading-signal-pipeline-task",
  },
  {
    title: "Diabetes Risk Prediction",
    description: "Classification study (Logistic Regression, Random Forest, SVM) on glucose, BMI, insulin and age, evaluated with precision, recall, F1 and confusion matrices.",
    tags: ["Scikit-learn", "Pandas", "EDA"],
    link: "https://github.com/MEHTABSINGH1/diabetes-prediction-ml",
  },
  {
    title: "JARVIS Voice Assistant",
    description: "Python voice assistant using speech recognition and NLP to automate search, reminders and system commands.",
    tags: ["Python", "SpeechRecognition", "NLP"],
    link: "https://github.com/MEHTABSINGH1/Voice-Assistant---JARVIS",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "C++", "Java", "SQL", "JavaScript / TypeScript", "Bash"] },
  { group: "Deep Learning", items: ["PyTorch", "TensorFlow / Keras", "JAX / Flax (basics)", "PyTorch Geometric", "timm", "Mixed-precision & multi-GPU"] },
  { group: "LLMs & NLP", items: ["Transformers", "PEFT", "Datasets", "LoRA / QLoRA", "RAG", "LangChain", "FAISS", "Gemini & OpenAI APIs", "spaCy", "NLTK"] },
  { group: "Machine Learning", items: ["scikit-learn", "XGBoost", "LightGBM", "Ablation design", "Significance testing", "Calibration", "SHAP", "Grad-CAM"] },
  { group: "Data & Geospatial", items: ["NumPy", "Pandas", "GeoPandas", "OSMnx", "NetworkX", "Matplotlib", "Seaborn"] },
  { group: "Systems & Tools", items: ["Git", "Linux", "Docker", "FastAPI", "Vertex AI", "Colab / Kaggle GPUs", "Weights & Biases", "pytest", "LaTeX"] },
  { group: "Foundations", items: ["Linear Algebra", "Probability & Statistics", "Optimization", "Data Structures & Algorithms"] },
];

export const education = [
  { degree: "M.Tech, Data Science & Artificial Intelligence (full-time)", school: "Indian Institute of Information Technology (IIIT) Dharwad", period: "Sep 2026 – 2028 (expected)" },
  { degree: "Minor in Artificial Intelligence", school: "Indian Institute of Technology (IIT) Ropar", period: "Nov 2024 – Apr 2026" },
  { degree: "B.Tech, Computer Science & Engineering", school: "Global Group of Institutes, Amritsar", period: "Sep 2022 – Jun 2026" },
];

export const certificates = [
  { title: "Minor in Artificial Intelligence — completed alongside B.Tech", issuer: "IIT Ropar" },
  { title: "ML Python Case Study — Diabetes Prediction", issuer: "Infosys Springboard" },
  { title: "HackArena Hackathon — participant", issuer: "Masai" },
  { title: "Ninja Slayground 2.0 — participant", issuer: "Coding Ninjas" },
];

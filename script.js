/* ==========================================================================
   RAFAEL BROWN — PORTFOLIO INTERACTIONS, THEME & I18N
   ========================================================================== */

/* ===== THEME TOGGLE (DARK / LIGHT) ===== */
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
root.setAttribute("data-theme", savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

/* ===== TYPEWRITER ===== */
let phrases = [
  "Analista de Dados & BI Júnior",
  "Suporte à Decisão · Power BI",
  "Cientista de Dados Júnior",
  "Python · SQL · XGBoost · ML",
  "RAG · NLP · Auditoria de Dados"
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeTimer = null;
const typewriterEl = document.getElementById("typewriter");

function runTypewriter() {
  if (!typewriterEl) return;
  const word = phrases[phraseIndex] || "";
  if (!isDeleting) {
    typewriterEl.textContent = word.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === word.length) {
      isDeleting = true;
      typeTimer = setTimeout(runTypewriter, 2000);
      return;
    }
  } else {
    typewriterEl.textContent = word.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  typeTimer = setTimeout(runTypewriter, isDeleting ? 50 : 85);
}

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
);
document.querySelectorAll(".fade-in").forEach((el) => revealObserver.observe(el));

/* ===== NAVBAR & BACK TO TOP ===== */
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("back-to-top");
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );
}

if (backToTop) {
  backToTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
}

window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 16);
    if (backToTop) backToTop.classList.toggle("visible", y > 400);

    const probe = y + 130;
    sections.forEach((sec) => {
      if (probe >= sec.offsetTop && probe < sec.offsetTop + sec.offsetHeight) {
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${sec.id}`);
        });
      }
    });
  },
  { passive: true }
);

/* ===== PROJECT FILTERS ===== */
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    projectCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      const visible = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !visible);
      if (visible) card.classList.add("visible");
    });
  });
});

/* ===== INTERNATIONALIZATION (PT-BR / EN / ES) ===== */
const translations = {
  "pt-BR": {
    typewriter: [
      "Analista de Dados & BI Júnior",
      "Suporte à Decisão · Power BI",
      "Cientista de Dados Júnior",
      "Python · SQL · XGBoost · ML",
      "RAG · NLP · Auditoria de Dados"
    ],
    "nav.experience": "Experiência",
    "nav.about": "Sobre",
    "nav.skills": "Skills",
    "nav.projects": "Projetos",
    "nav.education": "Formação",
    "nav.contact": "Contato",

    "hero.badge": "Estagiário na Câmara dos Deputados · Disponível em Jan/2027",
    "hero.desc": "Estagiário de <strong>Ciência e Análise de Dados</strong> na Ouvidoria Parlamentar da Câmara dos Deputados e graduando em <strong>Ciência de Dados e Machine Learning</strong> pelo UniCEUB (2026). Transformo dados brutos em dashboards executivos, pipelines de dados, modelos preditivos e soluções com <strong>RAG &amp; NLP</strong> — <strong>disponível para vagas Júnior a partir de janeiro</strong>.",
    "hero.ctaProjects": "Explorar projetos",
    "hero.ctaCv": "Baixar CV (PDF)",
    "hero.ctaContact": "Entrar em contato",

    "profile.award": "Prêmio Destaque em Inovação · UniCEUB",
    "profile.currentLabel": "Atuação atual",
    "profile.currentValue": "Câmara dos Deputados",
    "profile.locationLabel": "Localização",
    "profile.locationValue": "Brasília, DF",
    "profile.availLabel": "Disponibilidade",
    "profile.availValue": "Júnior · Jan/2027",

    "kpi.records": "Registros em pipelines & BI",
    "kpi.accuracy": "Acurácia em modelos ML",
    "kpi.award": "Testes Pytest · MotoAR",
    "kpi.certs": "Certificações & cursos",

    "exp.eyebrow": "Vivência no setor público",
    "exp.title": "Experiência <span class=\"gradient-text\">Profissional</span>",
    "exp.subtitle": "Atuação prática com dados corporativos, automação analítica e painéis executivos para tomada de decisão.",
    "exp.role": "Estagiário de Ciência e Análise de Dados",
    "exp.org": "Câmara dos Deputados — Ouvidoria Parlamentar · Brasília, DF",
    "exp.period": "Jun/2026 – Dez/2026 · Em andamento",
    "exp.b1": "<strong>BI e Controle Interno:</strong> Desenhei dashboard executivo no <strong>Power BI</strong> (integrando bases tratadas em CSV e Excel) para monitorar o rendimento da equipe, mapear sobrecarga entre servidores e dimensionar volume e natureza das demandas.",
    "exp.b2": "<strong>Impacto Estratégico e Cultura:</strong> Estruturei a avaliação da campanha <em>\"Mês do Servidor\" / \"Nosso Mês\"</em> cruzando adesão, elogios e sugestões administrativas (via Forms) para mensurar o impacto no engajamento e na cultura dos servidores da Câmara dos Deputados.",
    "exp.b3": "<strong>Automação e Governança:</strong> Desenvolvo consultas <strong>SQL</strong> e scripts em <strong>Python</strong> para automatizar rotinas analíticas, aplicando normas de segurança da informação, conformidade e boas práticas de visualização para tomada de decisão.",
    "exp.tagGov": "Governança de Dados",
    "exp.tagSec": "Segurança da Informação",

    "about.eyebrow": "Perfil profissional",
    "about.title": "Sobre <span class=\"gradient-text\">Mim</span>",
    "about.p1": "Olá! Sou <strong>Rafael Mascarenhas Brown de Andrade</strong>, graduando em <strong>Ciência de Dados e Machine Learning pelo UniCEUB</strong> (conclusão em 2026), baseado em Brasília – DF. Meu foco é converter dados brutos em inteligência acionável com rigor técnico e clareza executiva.",
    "about.p2": "Na <strong>Ouvidoria Parlamentar da Câmara dos Deputados</strong>, trabalho diariamente no ciclo real dos dados: extração e tratamento com <strong>Python e SQL</strong>, construção de dashboards estratégicos no <strong>Power BI</strong> e adesão a critérios rigorosos de governança, conformidade e integridade da informação.",
    "about.p3": "Nos meus projetos recentes no GitHub, uni <strong>Engenharia de Dados, Machine Learning e IA Generativa</strong>: do <strong>MotoAR</strong> (Arquitetura Medalhão em Parquet, XGBoost, MLflow, 76 testes Pytest, React 19 e Kubernetes — premiado com o <strong>Destaque em Inovação UniCEUB</strong>) a sistemas <strong>RAG Multi-Agente</strong> com <strong>Qdrant, LangChain, n8n, BERTimbau e GLiNER</strong> e APIs documentais containerizadas em <strong>FastAPI + Docker</strong>.",
    "about.p4": "Com o encerramento do estágio em dezembro de 2026, estou <strong>disponível a partir de janeiro</strong> para atuar como <strong>Analista de Dados Júnior, Analista de BI Júnior ou Cientista de Dados Júnior</strong>.",

    "vision.title": "Direcionamento de Carreira",
    "vision.v1": "<strong>Curto prazo:</strong> Encerrar o ciclo na Câmara dos Deputados em dez/2026 e iniciar em janeiro como Analista de Dados, BI ou Cientista de Dados Júnior.",
    "vision.v2": "<strong>Médio prazo:</strong> Aprofundar em Engenharia de Dados, MLOps e Sistemas de IA Generativa (RAG &amp; Agentes), entregando pipelines confiáveis em produção.",
    "vision.v3": "<strong>Longo prazo:</strong> Liderar iniciativas de Dados e IA em organizações orientadas a evidências ou criar produtos analíticos próprios.",
    "vision.v4": "<strong>Idiomas:</strong> Português (Nativo) e <strong>Inglês (Avançado)</strong> — atuação confortável com documentação, artigos e times internacionais.",

    "skills.eyebrow": "Competências técnicas",
    "skills.title": "Stack &amp; <span class=\"gradient-text\">Ferramentas</span>",
    "skills.c1": "Linguagens & Formatos",
    "skills.c2": "Visualização & BI",
    "skills.c3": "Análise & Machine Learning",
    "skills.c4": "IA Generativa, RAG & NLP",
    "skills.c5": "Engenharia, MLOps & APIs",
    "skills.c6": "Bancos de Dados & Storage",

    "tag.predictive": "Modelagem Preditiva",
    "tag.medallion": "Arquitetura Medalhão",
    "tag.forensic": "Auditoria Forense",
    "tag.integrity": "Integridade",
    "tag.traceability": "Rastreabilidade",

    "projects.eyebrow": "Portfólio técnico",
    "projects.title": "Projetos em <span class=\"gradient-text\">Destaque</span>",
    "projects.viewGithub": "Ver repositório no GitHub",
    "projects.uponRequest": "Detalhes sob consulta",

    "filter.all": "Todos",
    "filter.bi": "Dados & BI",
    "filter.ml": "ML & IA / RAG",
    "filter.eng": "Engenharia & APIs",

    "status.done": "Concluído",
    "status.academic": "Acadêmico",

    "p.motoar.status": "Destaque em Inovação · UniCEUB",
    "p.motoar.title": "MotoAR — Plataforma de Qualidade do Ar & Previsão (DF)",
    "p.motoar.desc": "Plataforma completa que combina dados reais do <strong>INMET (8.280 registros)</strong> e <strong>IQAir (36.301 leituras)</strong> em pipeline <strong>Arquitetura Medalhão (Parquet)</strong> com <strong>16 validações de qualidade</strong> e modelo <strong>XGBoost</strong> para gerar um <strong>Score MotoAR 0–100</strong> e recomendação de EPI para motociclistas. Governança em <strong>MLflow</strong>, <strong>76 testes Pytest</strong>, dashboards <strong>React 19 + Streamlit</strong> e infra em <strong>Kubernetes</strong>.",
    "p.motoar.archTitle": "Data Pipeline · Medalhão",
    "p.motoar.bronze": "INMET (8.280) + IQAir (36.301)",
    "p.motoar.silver": "Limpeza + 16 Quality Checks",
    "p.motoar.gold": "XGBoost · Score 0–100 · React & Streamlit",
    "p.motoar.awardDate": "Premiado · Jul/2026",

    "p.pln.title": "Sistema RAG Multi-Agente, Busca Vetorial & NLP",
    "p.pln.desc": "Aplicação de <strong>RAG e Chat Multi-Agente</strong> com armazenamento em <strong>MinIO</strong>, busca vetorial densa e auditoria de citações no <strong>Qdrant</strong> (UMAP), orquestração <strong>n8n</strong> com memória em <strong>PostgreSQL</strong>, <strong>LangChain</strong>, OpenAI/Gemini e NER em português (<strong>GLiNER + BERTimbau</strong> e spaCy) via <strong>Docker Compose</strong>.",

    "p.forensic.status": "Perícia DFIR & Integridade",
    "p.forensic.title": "WhatsApp Forensic SQLite & Media Workstation",
    "p.forensic.desc": "Estação de <strong>perícia digital (DFIR) e ciência de dados forense</strong> multiplataforma (<strong>iOS &amp; Android</strong>) em <strong>Python, FastAPI e SQLite Read-Only</strong>. Detecta <strong>mensagens apagadas e alterações</strong> em 5 camadas (<strong>SHA-256/MD5</strong>, cabeçalho binário, <code>Z_PRIMARYKEY</code>), analisa anomalias por <strong>Z-Score</strong>, valida CPF/CNPJ/PIX e gera <strong>Laudo Pericial</strong>.",

    "p.docx.title": "Automação Documental — DOCX Filler & Formulários Dinâmicos",
    "p.docx.desc": "Motor de automação que converte arquivos Word (<code>.docx</code>) em formulários estruturados para preenchimento dinâmico em memória, <strong>preservando 100% da formatação original</strong>. API RESTful em <strong>FastAPI</strong> e <strong>Pydantic</strong> (validação estrita <code>HTTP 422</code>), Swagger e Docker.",

    "p.energy.title": "Análise do Setor Energético — Dashboard (+55k)",
    "p.energy.desc": "Pipeline ETL em <strong>Python/Pandas</strong> com imputação por categoria e tratamento de outliers via <strong>IQR</strong> em base de <strong>+55.000 registros</strong>. Dashboard interativo em <strong>Streamlit/Plotly</strong> e saída estruturada pronta para <strong>Power BI</strong>.",

    "p.ml.title": "Classificação, Regressão & Estudos ML (87% Acurácia)",
    "p.ml.desc": "Ciclo ponta a ponta de modelagem preditiva com <strong>Scikit-Learn</strong> e <strong>TensorFlow</strong> alcançando <strong>87% de acurácia</strong>: análise exploratória, engenharia de features, validação cruzada e avaliação com foco em <strong>F1-score</strong> e <strong>ROC-AUC</strong>.",

    "p.nosql.title": "Laboratórios NoSQL & MLOps em Docker",
    "p.nosql.desc": "Arquiteturas containerizadas com <strong>Docker Compose</strong> integrando bancos <strong>MongoDB, Redis, Cassandra e Neo4j</strong>, armazenamento de objetos em <strong>MinIO</strong>, APIs Flask e fluxo de <strong>MLOps</strong> para serving e controle de ciclo de vida de modelos de ML.",

    "edu.eyebrow": "Base acadêmica & conquistas",
    "edu.title": "Formação &amp; <span class=\"gradient-text\">Certificações</span>",
    "edu.colTimeline": "Linha do tempo",
    "edu.colCerts": "Premiações & certificações",

    "tl.1.date": "Jun/2026 – Dez/2026 (em andamento)",
    "tl.1.title": "Estagiário de Ciência e Análise de Dados",
    "tl.1.sub": "Câmara dos Deputados — Ouvidoria Parlamentar · Brasília, DF",
    "tl.2.date": "Jul/2026",
    "tl.2.title": "Prêmio Destaque em Inovação (MotoAR)",
    "tl.2.sub": "UniCEUB · Reconhecimento por inovação tecnológica",
    "tl.3.date": "Jul/2026",
    "tl.3.title": "Certificação Intermediária em Data Science Analysis",
    "tl.3.sub": "UniCEUB · 900 horas",
    "tl.4.date": "2026",
    "tl.4.title": "Visualização de Dados & Segurança da Informação",
    "tl.4.sub": "Câmara dos Deputados / CEFOR · 26 horas (15h + 11h)",
    "tl.5.date": "Dez/2025",
    "tl.5.title": "Certificação Intermediária em Data Science Development",
    "tl.5.sub": "UniCEUB · 300 horas",
    "tl.6.date": "2022 – 2026 (previsão)",
    "tl.6.title": "Bacharelado em Ciência de Dados e Machine Learning",
    "tl.6.sub": "Centro Universitário de Brasília — UniCEUB · Brasília, DF",
    "tl.7.date": "2024",
    "tl.7.title": "Data Science Basics (750h) & Imersão Python",
    "tl.7.sub": "UniCEUB · Alura (6 cursos) · ENAP (Excel)",
    "tl.8.date": "2019 – 2022",
    "tl.8.title": "Bacharelado em Direito (incompleto)",
    "tl.8.sub": "UniCEUB · Brasília, DF",

    "cert.1.title": "Prêmio Destaque em Inovação (MotoAR)",
    "cert.1.org": "UniCEUB · Jul/2026 · Premiação",
    "cert.2.title": "Visualização de Dados — 15h",
    "cert.2.org": "Câmara dos Deputados / CEFOR · 2026",
    "cert.3.title": "Segurança da Informação e Ambientação — 11h",
    "cert.3.org": "Câmara dos Deputados / CEFOR · 2026",
    "cert.4.title": "Data Science Analysis (900h) & Development (300h)",
    "cert.4.org": "UniCEUB · Dez/2025 – Jul/2026",
    "cert.5.title": "Classificação com Machine Learning & Power BI Desktop",
    "cert.5.org": "Alura · Jul/2025 – Out/2025",
    "cert.6.title": "Excel Intermediário & Introdução ao Excel",
    "cert.6.org": "ENAP — Escola Nacional de Administração Pública · 2024–2025",
    "cert.7.title": "Data Science Basics (750h) & Formação Python (Pandas, NumPy)",
    "cert.7.org": "UniCEUB & Alura · 2024 · +6 cursos na trilha",

    "contact.eyebrow": "Disponível a partir de janeiro",
    "contact.title": "Vamos construir <span class=\"gradient-text\">com dados?</span>",
    "contact.desc": "Disponível a partir de janeiro de 2027 para oportunidades como Analista de Dados Júnior, Analista de BI Júnior ou Cientista de Dados Júnior — além de projetos colaborativos e networking na área de dados.",
    "contact.email": "E-mail",

    "footer.text": "Desenvolvido por <span class=\"footer-highlight\">Rafael Mascarenhas Brown de Andrade</span> · Ciência de Dados, BI &amp; IA · UniCEUB · Brasília, DF"
  },

  en: {
    typewriter: [
      "Junior Data & BI Analyst",
      "Decision Support · Power BI",
      "Junior Data Scientist",
      "Python · SQL · XGBoost · ML",
      "RAG · NLP · Data Auditing"
    ],
    "nav.experience": "Experience",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.education": "Education",
    "nav.contact": "Contact",

    "hero.badge": "Intern at the Brazilian Chamber of Deputies · Available Jan/2027",
    "hero.desc": "<strong>Data Science &amp; Analytics Intern</strong> at the Parliamentary Ombudsman of the Brazilian Chamber of Deputies and BSc student in <strong>Data Science &amp; Machine Learning</strong> at UniCEUB (2026). Turning raw data into executive dashboards, data pipelines, predictive models, and <strong>RAG &amp; NLP</strong> solutions — <strong>available for Junior roles starting in January</strong>.",
    "hero.ctaProjects": "Explore projects",
    "hero.ctaCv": "Download CV (PDF)",
    "hero.ctaContact": "Get in touch",

    "profile.award": "Innovation Highlight Award · UniCEUB",
    "profile.currentLabel": "Current role",
    "profile.currentValue": "Chamber of Deputies",
    "profile.locationLabel": "Location",
    "profile.locationValue": "Brasília, Brazil",
    "profile.availLabel": "Availability",
    "profile.availValue": "Junior · Jan/2027",

    "kpi.records": "Records in pipelines & BI",
    "kpi.accuracy": "ML model accuracy",
    "kpi.award": "Pytest tests · MotoAR",
    "kpi.certs": "Certifications & courses",

    "exp.eyebrow": "Public sector experience",
    "exp.title": "Professional <span class=\"gradient-text\">Experience</span>",
    "exp.subtitle": "Hands-on work with corporate data flows, analytical automation, and executive dashboards for decision-making.",
    "exp.role": "Data Science & Analytics Intern",
    "exp.org": "Brazilian Chamber of Deputies — Parliamentary Ombudsman · Brasília, Brazil",
    "exp.period": "Jun/2026 – Dec/2026 · Ongoing",
    "exp.b1": "<strong>BI &amp; Internal Control:</strong> Designed an executive <strong>Power BI</strong> dashboard (integrating cleaned CSV and Excel sources) to monitor team performance, map workload distribution across civil servants, and measure demand volume and categories.",
    "exp.b2": "<strong>Strategic Impact &amp; Culture:</strong> Structured the impact evaluation of the <em>\"Public Servant Month\" / \"Nosso Mês\"</em> campaign by cross-referencing participation, compliments, and administrative suggestions (via Forms) to measure engagement and organizational culture impact.",
    "exp.b3": "<strong>Automation &amp; Governance:</strong> Develop <strong>SQL</strong> queries and <strong>Python</strong> scripts to automate analytical workflows, applying information security standards, compliance, and visualization best practices to support leadership decision-making.",
    "exp.tagGov": "Data Governance",
    "exp.tagSec": "Information Security",

    "about.eyebrow": "Professional profile",
    "about.title": "About <span class=\"gradient-text\">Me</span>",
    "about.p1": "Hello! I am <strong>Rafael Mascarenhas Brown de Andrade</strong>, completing my BSc in <strong>Data Science and Machine Learning at UniCEUB</strong> (2026), based in Brasília, Brazil. My focus is turning raw data into actionable intelligence with technical rigor and executive clarity.",
    "about.p2": "At the <strong>Parliamentary Ombudsman of the Brazilian Chamber of Deputies</strong>, I work daily across the real data lifecycle: extraction and transformation with <strong>Python and SQL</strong>, strategic dashboards in <strong>Power BI</strong>, and strict adherence to governance, compliance, and information integrity.",
    "about.p3": "Across my recent GitHub projects, I combined <strong>Data Engineering, Machine Learning, and Generative AI</strong>: from <strong>MotoAR</strong> (Parquet Medallion Architecture, XGBoost, MLflow, 76 Pytest tests, React 19, and Kubernetes — winner of the <strong>UniCEUB Innovation Highlight Award</strong>) to <strong>Multi-Agent RAG</strong> systems with <strong>Qdrant, LangChain, n8n, BERTimbau, and GLiNER</strong> and containerized document APIs in <strong>FastAPI + Docker</strong>.",
    "about.p4": "As my internship concludes in December 2026, I am <strong>available starting in January</strong> for <strong>Junior Data Analyst, Junior BI Analyst, or Junior Data Scientist</strong> roles.",

    "vision.title": "Career Direction",
    "vision.v1": "<strong>Short term:</strong> Wrap up my internship at the Brazilian Chamber of Deputies in Dec/2026 and start in January as a Junior Data, BI, or Data Science professional.",
    "vision.v2": "<strong>Medium term:</strong> Deepen my expertise in Data Engineering, MLOps, and Generative AI systems (RAG &amp; Agents), delivering reliable production pipelines.",
    "vision.v3": "<strong>Long term:</strong> Lead Data and AI initiatives in evidence-driven organizations or build analytical products of my own.",
    "vision.v4": "<strong>Languages:</strong> Portuguese (Native) and <strong>English (Advanced)</strong> — comfortable working with technical documentation, papers, and international teams.",

    "skills.eyebrow": "Technical capabilities",
    "skills.title": "Stack &amp; <span class=\"gradient-text\">Tools</span>",
    "skills.c1": "Languages & Formats",
    "skills.c2": "Visualization & BI",
    "skills.c3": "Analytics & Machine Learning",
    "skills.c4": "GenAI, RAG & NLP",
    "skills.c5": "Engineering, MLOps & APIs",
    "skills.c6": "Databases & Storage",

    "tag.predictive": "Predictive Modeling",
    "tag.medallion": "Medallion Architecture",
    "tag.forensic": "Forensic Auditing",
    "tag.integrity": "Data Integrity",
    "tag.traceability": "Traceability",

    "projects.eyebrow": "Technical portfolio",
    "projects.title": "Featured <span class=\"gradient-text\">Projects</span>",
    "projects.viewGithub": "View repository on GitHub",
    "projects.uponRequest": "Details upon request",

    "filter.all": "All",
    "filter.bi": "Data & BI",
    "filter.ml": "ML & AI / RAG",
    "filter.eng": "Engineering & APIs",

    "status.done": "Completed",
    "status.academic": "Academic",

    "p.motoar.status": "Innovation Highlight · UniCEUB",
    "p.motoar.title": "MotoAR — Air Quality & Forecasting Platform (DF)",
    "p.motoar.desc": "End-to-end platform combining real <strong>INMET (8,280 records)</strong> and <strong>IQAir (36,301 readings)</strong> data in a <strong>Parquet Medallion pipeline</strong> with <strong>16 data quality checks</strong> and an <strong>XGBoost</strong> model producing a <strong>0–100 MotoAR Score</strong> and PPE recommendations for riders. Governance with <strong>MLflow</strong>, <strong>76 Pytest tests</strong>, <strong>React 19 + Streamlit</strong> dashboards, and <strong>Kubernetes</strong> manifests.",
    "p.motoar.archTitle": "Data Pipeline · Medallion",
    "p.motoar.bronze": "INMET (8,280) + IQAir (36,301)",
    "p.motoar.silver": "Cleaning + 16 Quality Checks",
    "p.motoar.gold": "XGBoost · 0–100 Score · React & Streamlit",
    "p.motoar.awardDate": "Awarded · Jul/2026",

    "p.pln.title": "Multi-Agent RAG System, Vector Search & NLP",
    "p.pln.desc": "<strong>RAG and Multi-Agent Chat</strong> application featuring <strong>MinIO</strong> storage, dense vector search and citation auditing in <strong>Qdrant</strong> (UMAP), <strong>n8n</strong> orchestration with <strong>PostgreSQL</strong> session memory, <strong>LangChain</strong>, OpenAI/Gemini, and Portuguese NER (<strong>GLiNER + BERTimbau</strong> &amp; spaCy) via <strong>Docker Compose</strong>.",

    "p.forensic.status": "DFIR & Data Integrity",
    "p.forensic.title": "WhatsApp Forensic SQLite & Media Workstation",
    "p.forensic.desc": "Cross-platform (<strong>iOS &amp; Android</strong>) <strong>digital forensics (DFIR) &amp; forensic data science</strong> workstation built with <strong>Python, FastAPI, and Read-Only SQLite</strong>. Detects <strong>deleted messages and tampering</strong> across 5 layers (<strong>SHA-256/MD5</strong>, binary headers, <code>Z_PRIMARYKEY</code>), runs <strong>Z-Score</strong> anomaly detection, validates CPF/CNPJ/PIX, and exports <strong>Forensic Reports</strong>.",

    "p.docx.title": "Document Automation — DOCX Filler & Dynamic Forms",
    "p.docx.desc": "Automation engine that converts Word files (<code>.docx</code>) into structured forms for dynamic in-memory filling while <strong>preserving 100% of original formatting</strong>. RESTful API built with <strong>FastAPI</strong> and <strong>Pydantic</strong> (strict <code>HTTP 422</code> validation), Swagger, and Docker.",

    "p.energy.title": "Energy Sector Analysis — Dashboard (55k+)",
    "p.energy.desc": "<strong>Python/Pandas</strong> ETL pipeline with category imputation and <strong>IQR</strong> outlier handling on a <strong>55,000+ record</strong> dataset. Interactive <strong>Streamlit/Plotly</strong> dashboard with clean output ready for <strong>Power BI</strong>.",

    "p.ml.title": "Classification, Regression & ML Studies (87% Acc.)",
    "p.ml.desc": "End-to-end predictive modeling workflow using <strong>Scikit-Learn</strong> and <strong>TensorFlow</strong> reaching <strong>87% accuracy</strong>: exploratory analysis, feature engineering, cross-validation, and evaluation focused on <strong>F1-score</strong> and <strong>ROC-AUC</strong>.",

    "p.nosql.title": "NoSQL & MLOps Labs in Docker",
    "p.nosql.desc": "Containerized <strong>Docker Compose</strong> architectures integrating <strong>MongoDB, Redis, Cassandra, and Neo4j</strong>, <strong>MinIO</strong> object storage, Flask APIs, and an <strong>MLOps</strong> workflow for ML model serving and lifecycle management.",

    "edu.eyebrow": "Academic foundation & achievements",
    "edu.title": "Education &amp; <span class=\"gradient-text\">Certifications</span>",
    "edu.colTimeline": "Timeline",
    "edu.colCerts": "Awards & certifications",

    "tl.1.date": "Jun/2026 – Dec/2026 (ongoing)",
    "tl.1.title": "Data Science & Analytics Intern",
    "tl.1.sub": "Brazilian Chamber of Deputies — Parliamentary Ombudsman · Brasília, Brazil",
    "tl.2.date": "Jul/2026",
    "tl.2.title": "Innovation Highlight Award (MotoAR)",
    "tl.2.sub": "UniCEUB · Recognition for technological innovation",
    "tl.3.date": "Jul/2026",
    "tl.3.title": "Intermediate Certification in Data Science Analysis",
    "tl.3.sub": "UniCEUB · 900 hours",
    "tl.4.date": "2026",
    "tl.4.title": "Data Visualization & Information Security",
    "tl.4.sub": "Chamber of Deputies / CEFOR · 26 hours (15h + 11h)",
    "tl.5.date": "Dec/2025",
    "tl.5.title": "Intermediate Certification in Data Science Development",
    "tl.5.sub": "UniCEUB · 300 hours",
    "tl.6.date": "2022 – 2026 (expected)",
    "tl.6.title": "BSc in Data Science and Machine Learning",
    "tl.6.sub": "University Center of Brasília — UniCEUB · Brasília, Brazil",
    "tl.7.date": "2024",
    "tl.7.title": "Data Science Basics (750h) & Python Track",
    "tl.7.sub": "UniCEUB · Alura (6 courses) · ENAP (Excel)",
    "tl.8.date": "2019 – 2022",
    "tl.8.title": "Law Degree (incomplete)",
    "tl.8.sub": "UniCEUB · Brasília, Brazil",

    "cert.1.title": "Innovation Highlight Award (MotoAR)",
    "cert.1.org": "UniCEUB · Jul/2026 · Award",
    "cert.2.title": "Data Visualization — 15h",
    "cert.2.org": "Brazilian Chamber of Deputies / CEFOR · 2026",
    "cert.3.title": "Information Security & Orientation — 11h",
    "cert.3.org": "Brazilian Chamber of Deputies / CEFOR · 2026",
    "cert.4.title": "Data Science Analysis (900h) & Development (300h)",
    "cert.4.org": "UniCEUB · Dec/2025 – Jul/2026",
    "cert.5.title": "ML Classification & Power BI Desktop",
    "cert.5.org": "Alura · Jul/2025 – Oct/2025",
    "cert.6.title": "Intermediate & Introductory Excel",
    "cert.6.org": "ENAP — National School of Public Administration · 2024–2025",
    "cert.7.title": "Data Science Basics (750h) & Python Track (Pandas, NumPy)",
    "cert.7.org": "UniCEUB & Alura · 2024 · +6 courses in track",

    "contact.eyebrow": "Available starting in January",
    "contact.title": "Let's build <span class=\"gradient-text\">with data?</span>",
    "contact.desc": "Available starting in January 2027 for Junior Data Analyst, Junior BI Analyst, or Junior Data Scientist roles — as well as collaborative projects and networking in data.",
    "contact.email": "Email",

    "footer.text": "Built by <span class=\"footer-highlight\">Rafael Mascarenhas Brown de Andrade</span> · Data Science, BI &amp; AI · UniCEUB · Brasília, Brazil"
  },

  es: {
    typewriter: [
      "Analista de Datos y BI Júnior",
      "Soporte a la Decisión · Power BI",
      "Científico de Datos Júnior",
      "Python · SQL · XGBoost · ML",
      "RAG · NLP · Auditoría de Datos"
    ],
    "nav.experience": "Experiencia",
    "nav.about": "Sobre mí",
    "nav.skills": "Skills",
    "nav.projects": "Proyectos",
    "nav.education": "Formación",
    "nav.contact": "Contacto",

    "hero.badge": "Pasante en la Cámara de Diputados · Disponible en Ene/2027",
    "hero.desc": "Pasante de <strong>Ciencia y Análisis de Datos</strong> en la Defensoría Parlamentaria de la Cámara de Diputados y estudiante de <strong>Ciencia de Datos y Machine Learning</strong> en UniCEUB (2026). Transformo datos brutos en dashboards ejecutivos, pipelines de datos, modelos predictivos y soluciones con <strong>RAG y NLP</strong> — <strong>disponible para puestos Júnior a partir de enero</strong>.",
    "hero.ctaProjects": "Explorar proyectos",
    "hero.ctaCv": "Descargar CV (PDF)",
    "hero.ctaContact": "Contactarme",

    "profile.award": "Premio Destaque en Innovación · UniCEUB",
    "profile.currentLabel": "Rol actual",
    "profile.currentValue": "Cámara de Diputados",
    "profile.locationLabel": "Ubicación",
    "profile.locationValue": "Brasilia, Brasil",
    "profile.availLabel": "Disponibilidad",
    "profile.availValue": "Júnior · Ene/2027",

    "kpi.records": "Registros en pipelines y BI",
    "kpi.accuracy": "Precisión en modelos ML",
    "kpi.award": "Pruebas Pytest · MotoAR",
    "kpi.certs": "Certificaciones y cursos",

    "exp.eyebrow": "Experiencia en el sector público",
    "exp.title": "Experiencia <span class=\"gradient-text\">Profesional</span>",
    "exp.subtitle": "Trabajo práctico con datos corporativos, automatización analítica y paneles ejecutivos para la toma de decisiones.",
    "exp.role": "Pasante de Ciencia y Análisis de Datos",
    "exp.org": "Cámara de Diputados — Defensoría Parlamentaria · Brasilia, Brasil",
    "exp.period": "Jun/2026 – Dic/2026 · En curso",
    "exp.b1": "<strong>BI y Control Interno:</strong> Diseñé un dashboard ejecutivo en <strong>Power BI</strong> (integrando bases tratadas en CSV y Excel) para monitorear el rendimiento del equipo, mapear sobrecargas entre servidores y dimensionar el volumen y tipo de demandas.",
    "exp.b2": "<strong>Impacto Estratégico y Cultura:</strong> Estructuré la evaluación de la campaña <em>\"Mes del Servidor\" / \"Nosso Mês\"</em> cruzando participación, elogios y sugerencias administrativas (vía Forms) para medir el impacto en el compromiso y la cultura organizacional.",
    "exp.b3": "<strong>Automatización y Gobernanza:</strong> Desarrollo consultas <strong>SQL</strong> y scripts en <strong>Python</strong> para automatizar rutinas analíticas, aplicando normas de seguridad de la información, cumplimiento y buenas prácticas de visualización para la toma de decisiones.",
    "exp.tagGov": "Gobernanza de Datos",
    "exp.tagSec": "Seguridad de la Información",

    "about.eyebrow": "Perfil profesional",
    "about.title": "Sobre <span class=\"gradient-text\">Mí</span>",
    "about.p1": "¡Hola! Soy <strong>Rafael Mascarenhas Brown de Andrade</strong>, estudiante de último año de <strong>Ciencia de Datos y Machine Learning en UniCEUB</strong> (2026), en Brasilia, Brasil. Mi enfoque es convertir datos brutos en inteligencia accionable con rigor técnico y claridad ejecutiva.",
    "about.p2": "En la <strong>Defensoría Parlamentaria de la Cámara de Diputados</strong> trabajo diariamente en el ciclo real de los datos: extracción y tratamiento con <strong>Python y SQL</strong>, dashboards estratégicos en <strong>Power BI</strong> y estricto cumplimiento de gobernanza e integridad de la información.",
    "about.p3": "En mis proyectos recientes en GitHub integré <strong>Ingeniería de Datos, Machine Learning e IA Generativa</strong>: desde <strong>MotoAR</strong> (Arquitectura Medallón en Parquet, XGBoost, MLflow, 76 pruebas Pytest, React 19 y Kubernetes — premiado con el <strong>Destaque en Innovación UniCEUB</strong>) hasta sistemas <strong>RAG Multi-Agente</strong> con <strong>Qdrant, LangChain, n8n, BERTimbau y GLiNER</strong> y APIs documentales en <strong>FastAPI + Docker</strong>.",
    "about.p4": "Al finalizar la pasantía en diciembre de 2026, estaré <strong>disponible a partir de enero</strong> para oportunidades como <strong>Analista de Datos Júnior, Analista de BI Júnior o Científico de Datos Júnior</strong>.",

    "vision.title": "Dirección Profesional",
    "vision.v1": "<strong>Corto plazo:</strong> Concluir el ciclo en la Cámara de Diputados en dic/2026 e iniciar en enero como Analista de Datos, BI o Científico de Datos Júnior.",
    "vision.v2": "<strong>Mediano plazo:</strong> Profundizar en Ingeniería de Datos, MLOps y Sistemas de IA Generativa (RAG y Agentes), entregando pipelines confiables en producción.",
    "vision.v3": "<strong>Largo plazo:</strong> Liderar iniciativas de Datos e IA en organizaciones orientadas a evidencias o crear productos analíticos propios.",
    "vision.v4": "<strong>Idiomas:</strong> Portugués (Nativo) e <strong>Inglés (Avanzado)</strong> — trabajo fluido con documentación técnica, artículos y equipos internacionales.",

    "skills.eyebrow": "Competencias técnicas",
    "skills.title": "Stack y <span class=\"gradient-text\">Herramientas</span>",
    "skills.c1": "Lenguajes y Formatos",
    "skills.c2": "Visualización y BI",
    "skills.c3": "Análisis y Machine Learning",
    "skills.c4": "IA Generativa, RAG y NLP",
    "skills.c5": "Ingeniería, MLOps y APIs",
    "skills.c6": "Bases de Datos y Storage",

    "tag.predictive": "Modelado Predictivo",
    "tag.medallion": "Arquitectura Medallón",
    "tag.forensic": "Auditoría Forense",
    "tag.integrity": "Integridad",
    "tag.traceability": "Trazabilidad",

    "projects.eyebrow": "Portafolio técnico",
    "projects.title": "Proyectos <span class=\"gradient-text\">Destacados</span>",
    "projects.viewGithub": "Ver repositorio en GitHub",
    "projects.uponRequest": "Detalles bajo consulta",

    "filter.all": "Todos",
    "filter.bi": "Datos y BI",
    "filter.ml": "ML e IA / RAG",
    "filter.eng": "Ingeniería y APIs",

    "status.done": "Concluido",
    "status.academic": "Académico",

    "p.motoar.status": "Destaque en Innovación · UniCEUB",
    "p.motoar.title": "MotoAR — Plataforma de Calidad del Aire y Predicción (DF)",
    "p.motoar.desc": "Plataforma completa que combina datos reales de <strong>INMET (8.280 registros)</strong> e <strong>IQAir (36.301 lecturas)</strong> en un pipeline <strong>Medallón (Parquet)</strong> con <strong>16 validaciones de calidad</strong> y modelo <strong>XGBoost</strong> generando un <strong>Score MotoAR 0–100</strong> y recomendación de EPP para motociclistas. Gobernanza en <strong>MLflow</strong>, <strong>76 pruebas Pytest</strong>, dashboards <strong>React 19 + Streamlit</strong> e infra en <strong>Kubernetes</strong>.",
    "p.motoar.archTitle": "Data Pipeline · Medallón",
    "p.motoar.bronze": "INMET (8.280) + IQAir (36.301)",
    "p.motoar.silver": "Limpieza + 16 Quality Checks",
    "p.motoar.gold": "XGBoost · Score 0–100 · React y Streamlit",
    "p.motoar.awardDate": "Premiado · Jul/2026",

    "p.pln.title": "Sistema RAG Multi-Agente, Búsqueda Vectorial y NLP",
    "p.pln.desc": "Aplicación de <strong>RAG y Chat Multi-Agente</strong> con almacenamiento en <strong>MinIO</strong>, búsqueda vectorial densa y auditoría de citas en <strong>Qdrant</strong> (UMAP), orquestación <strong>n8n</strong> con memoria en <strong>PostgreSQL</strong>, <strong>LangChain</strong>, OpenAI/Gemini y NER en portugués (<strong>GLiNER + BERTimbau</strong> y spaCy) en <strong>Docker Compose</strong>.",

    "p.forensic.status": "Pericia DFIR e Integridad",
    "p.forensic.title": "WhatsApp Forensic SQLite & Media Workstation",
    "p.forensic.desc": "Estación multiplataforma (<strong>iOS y Android</strong>) de <strong>pericia digital (DFIR) y ciencia de datos forense</strong> en <strong>Python, FastAPI y SQLite Read-Only</strong>. Detecta <strong>mensajes eliminados y alteraciones</strong> en 5 capas (<strong>SHA-256/MD5</strong>, encabezado binario, <code>Z_PRIMARYKEY</code>), analiza anomalías con <strong>Z-Score</strong>, valida CPF/CNPJ/PIX y genera <strong>Informes Periciales</strong>.",

    "p.docx.title": "Automatización Documental — DOCX Filler y Formularios Dinámicos",
    "p.docx.desc": "Motor de automatización que convierte archivos Word (<code>.docx</code>) en formularios estructurados para rellenado dinámico en memoria, <strong>preservando el 100% del formato original</strong>. API RESTful en <strong>FastAPI</strong> y <strong>Pydantic</strong> (validación estricta <code>HTTP 422</code>), Swagger y Docker.",

    "p.energy.title": "Análisis del Sector Energético — Dashboard (+55k)",
    "p.energy.desc": "Pipeline ETL en <strong>Python/Pandas</strong> con imputación por categoría y manejo de outliers con <strong>IQR</strong> sobre <strong>+55.000 registros</strong>. Dashboard interactivo en <strong>Streamlit/Plotly</strong> y salida estructurada lista para <strong>Power BI</strong>.",

    "p.ml.title": "Clasificación, Regresión y Estudios ML (87% Precisión)",
    "p.ml.desc": "Ciclo completo de modelado predictivo con <strong>Scikit-Learn</strong> y <strong>TensorFlow</strong> alcanzando <strong>87% de precisión</strong>: análisis exploratorio, ingeniería de features, validación cruzada y evaluación en <strong>F1-score</strong> y <strong>ROC-AUC</strong>.",

    "p.nosql.title": "Laboratorios NoSQL y MLOps en Docker",
    "p.nosql.desc": "Arquitecturas en contenedores con <strong>Docker Compose</strong> integrando <strong>MongoDB, Redis, Cassandra y Neo4j</strong>, almacenamiento <strong>MinIO</strong>, APIs Flask y flujo de <strong>MLOps</strong> para serving y ciclo de vida de modelos de ML.",

    "edu.eyebrow": "Base académica y logros",
    "edu.title": "Formación y <span class=\"gradient-text\">Certificaciones</span>",
    "edu.colTimeline": "Línea de tiempo",
    "edu.colCerts": "Premios y certificaciones",

    "tl.1.date": "Jun/2026 – Dic/2026 (en curso)",
    "tl.1.title": "Pasante de Ciencia y Análisis de Datos",
    "tl.1.sub": "Cámara de Diputados — Defensoría Parlamentaria · Brasilia, Brasil",
    "tl.2.date": "Jul/2026",
    "tl.2.title": "Premio Destaque en Innovación (MotoAR)",
    "tl.2.sub": "UniCEUB · Reconocimiento por innovación tecnológica",
    "tl.3.date": "Jul/2026",
    "tl.3.title": "Certificación Intermedia en Data Science Analysis",
    "tl.3.sub": "UniCEUB · 900 horas",
    "tl.4.date": "2026",
    "tl.4.title": "Visualización de Datos y Seguridad de la Información",
    "tl.4.sub": "Cámara de Diputados / CEFOR · 26 horas (15h + 11h)",
    "tl.5.date": "Dic/2025",
    "tl.5.title": "Certificación Intermedia en Data Science Development",
    "tl.5.sub": "UniCEUB · 300 horas",
    "tl.6.date": "2022 – 2026 (previsto)",
    "tl.6.title": "Licenciatura en Ciencia de Datos y Machine Learning",
    "tl.6.sub": "Centro Universitario de Brasilia — UniCEUB · Brasilia, Brasil",
    "tl.7.date": "2024",
    "tl.7.title": "Data Science Basics (750h) e Inmersión Python",
    "tl.7.sub": "UniCEUB · Alura (6 cursos) · ENAP (Excel)",
    "tl.8.date": "2019 – 2022",
    "tl.8.title": "Licenciatura en Derecho (incompleta)",
    "tl.8.sub": "UniCEUB · Brasilia, Brasil",

    "cert.1.title": "Premio Destaque en Innovación (MotoAR)",
    "cert.1.org": "UniCEUB · Jul/2026 · Premio",
    "cert.2.title": "Visualización de Datos — 15h",
    "cert.2.org": "Cámara de Diputados / CEFOR · 2026",
    "cert.3.title": "Seguridad de la Información y Ambientación — 11h",
    "cert.3.org": "Cámara de Diputados / CEFOR · 2026",
    "cert.4.title": "Data Science Analysis (900h) y Development (300h)",
    "cert.4.org": "UniCEUB · Dic/2025 – Jul/2026",
    "cert.5.title": "Clasificación con Machine Learning y Power BI Desktop",
    "cert.5.org": "Alura · Jul/2025 – Oct/2025",
    "cert.6.title": "Excel Intermedio e Introducción a Excel",
    "cert.6.org": "ENAP — Escuela Nacional de Administración Pública · 2024–2025",
    "cert.7.title": "Data Science Basics (750h) y Ruta Python (Pandas, NumPy)",
    "cert.7.org": "UniCEUB y Alura · 2024 · +6 cursos en la ruta",

    "contact.eyebrow": "Disponible a partir de enero",
    "contact.title": "¿Construimos <span class=\"gradient-text\">con datos?</span>",
    "contact.desc": "Disponible a partir de enero de 2027 para oportunidades como Analista de Datos Júnior, Analista de BI Júnior o Científico de Datos Júnior — además de proyectos colaborativos y networking en datos.",
    "contact.email": "Correo",

    "footer.text": "Desarrollado por <span class=\"footer-highlight\">Rafael Mascarenhas Brown de Andrade</span> · Ciencia de Datos, BI e IA · UniCEUB · Brasilia, Brasil"
  }
};

const cvFiles = {
  "pt-BR": "cv-rafael-brown.pdf",
  en: "cv-rafael-brown-en.pdf",
  es: "cv-rafael-brown-es.pdf"
};

function applyLanguage(language) {
  const dict = translations[language] || translations["pt-BR"];
  root.lang = language;

  const cvBtn = document.getElementById("cv-download-btn");
  if (cvBtn) {
    cvBtn.setAttribute("href", cvFiles[language] || cvFiles["pt-BR"]);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll(".language-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.language === language);
  });

  phrases = dict.typewriter || phrases;
  phraseIndex = 0;
  charIndex = 0;
  isDeleting = false;
  if (typeTimer) clearTimeout(typeTimer);
  runTypewriter();

  localStorage.setItem("portfolio-language", language);
}

document.querySelectorAll(".language-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.language));
});

applyLanguage(localStorage.getItem("portfolio-language") || "pt-BR");

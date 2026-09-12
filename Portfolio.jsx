import React, { useEffect, useState } from "react";
import { Mail, Github, Linkedin, ExternalLink, ArrowUpRight, Cpu, Code2, Database, Wrench, Moon, Sun, ChevronDown } from "lucide-react";

const LIGHT_COLORS = {
  bg: "#F5F6F8",
  ink: "#11142B",
  sub: "#4B4F6B",
  line: "#DBDEE6",
  indigo: "#4640DE",
  indigoDeep: "#232761",
  amber: "#C98A2E",
  card: "#FFFFFF",
};

const DARK_COLORS = {
  bg: "#11142B",
  ink: "#F5F6F8",
  sub: "#BFC3D7",
  line: "#34395A",
  indigo: "#8D89FF",
  indigoDeep: "#D6D4FF",
  amber: "#E8B65E",
  card: "#1B2040",
};

let COLORS = LIGHT_COLORS;

const EXPERIENCE = [
  {
    role: "AI Engineer",
    org: "Simplify Indonesia",
    dates: "Dec 2025 — Present",
    note: "Building a full-stack AI test-automation platform.",
    highlights: [
      "Built and maintained a full-stack platform that generates test scripts from test-case evidence and source-code scanning.",
      "Supported System Test, UAT, Unit Test, Sanity Test, Smoke Test, and Integration Test across Playwright, Selenium, and Katalon.",
      "Improved generated-script reliability and added automatic feedback that updates test results and statuses after execution.",
      "Built Python data-cleaning and preprocessing pipelines for Qdrant to improve retrieval relevance.",
      "Prototyped code-aware RAG using AST and Tree-sitter chunking, evaluated outputs with RAGAS, and structured agent outputs for PDF and Word delivery.",
    ],
  },
  {
    role: "Data Scientist & ML Engineer",
    org: "Tabel Data Informatika",
    dates: "Jul 2023 — Nov 2025",
    note: "LLM fine-tuning, RAG chatbots, fraud detection.",
    highlights: [
      "Fine-tuned large language models for domain-specific datasets and delivered client training on LLM usage and customization.",
      "Developed and deployed generative chatbots using open-source LLMs, LangChain, and vector databases.",
      "Designed fraud detection models, customer segmentation algorithms, and recommendation systems.",
      "Managed ETL workloads exceeding 130 million records and improved processing efficiency through feature engineering and parallelization.",
    ],
  },
  {
    role: "Data Scientist Intern",
    org: "Tabel Data Informatika",
    dates: "Jan 2023 — Jul 2023",
    note: "Data pipelines and fraud-detection modeling.",
    highlights: [
      "Collected, extracted, and migrated data from multiple databases using Airbyte and SQL.",
      "Built predictive models that improved fraud detection rates.",
      "Created Metabase visualizations and reports to support data-driven decisions.",
    ],
  },
  {
    role: "Data Scientist Intern",
    org: "ID/X Partners",
    dates: "Oct 2022",
    note: "Credit-risk prediction models.",
    highlights: [
      "Developed machine-learning models for credit-risk prediction and optimized accuracy through hyperparameter tuning.",
      "Analyzed structured and unstructured data to improve predictive performance.",
    ],
  },
];

const FOCUS_AREAS = [
  { label: "Data Engineering", note: "Cleaning, ETL, and pipelines feeding models and vector stores." },
  { label: "AI & Machine Learning", note: "NLP, computer vision, and generative AI, from training to evaluation." },
  { label: "RAG & LLM Optimization", note: "Retrieval pipelines, fine-tuning, and quantization for production LLMs." },
  { label: "Agentic AI", note: "Agents that read specs and code, then act — like automated test generation." },
];

const TOOL_GROUPS = [
  { label: "AI & ML", items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Generative AI", "Agentic AI", "LLM Optimization", "Model Evaluation", "Fraud Detection"] },
  { label: "Frameworks", items: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "LangChain", "Deep Agents", "MCP", "RAGAS", "FastAPI"] },
  { label: "Data & vector stores", items: ["Qdrant", "Milvus", "ChromaDB", "Elasticsearch", "SQL", "ClickHouse", "Neo4j", "Airbyte", "Metabase"] },
  { label: "Infra & tooling", items: ["Ollama", "Git", "GitHub", "GitLab", "CI/CD", "Jupyter Notebook", "Google Cloud Platform"] },
];

const TOOL_ICONS = {
  Python: "python",
  TensorFlow: "tensorflow",
  PyTorch: "pytorch",
  "Scikit-learn": "scikitlearn",
  LangChain: "langchain",
  MCP: "modelcontextprotocol",
  FastAPI: "fastapi",
  Qdrant: "qdrant",
  Milvus: "milvus",
  ChromaDB: "chromadb",
  Elasticsearch: "elasticsearch",
  SQL: "postgresql",
  ClickHouse: "clickhouse",
  Neo4j: "neo4j",
  Airbyte: "airbyte",
  Metabase: "metabase",
  Ollama: "ollama",
  Git: "git",
  GitHub: "github",
  GitLab: "gitlab",
  "Jupyter Notebook": "jupyter",
  "Google Cloud Platform": "googlecloud",
};

const TOOL_FALLBACKS = {
  "AI & ML": Cpu,
  Frameworks: Code2,
  "Data & vector stores": Database,
  "Infra & tooling": Wrench,
};

function ToolIcon({ name, group }) {
  const slug = TOOL_ICONS[name];
  if (!slug) {
    const Icon = TOOL_FALLBACKS[group] || Wrench;
    return <Icon size={15} strokeWidth={1.8} aria-hidden="true" />;
  }
  return <img src={`https://cdn.simpleicons.org/${slug}/4640DE`} alt="" width="15" height="15" loading="lazy" />;
}

const ARTICLES = [
  {
    title: "Fine-tuning embedding models with Matryoshka representation learning",
    blurb: "A walkthrough of training embedding models with nested, truncatable representations.",
    date: "Oct 2025",
    url: "https://medium.com/@diegoprayudha1/fine-tuning-embedding-models-with-matryoshka-representation-learning-de7d4680b011",
  },
  {
    title: "Evaluating RAG applications with Ragas",
    blurb: "How to measure retrieval and generation quality in a RAG pipeline, not just ship it and hope.",
    date: "Apr 2025",
    url: "https://medium.com/@diegoprayudha1/evaluating-retrieval-augmented-generation-rag-applications-with-ragas-4ae2bb92bd27",
  },
];

const MODELS = [
  {
    name: "modernbert-embed-base-legal-matryoshka-2",
    tag: "Sentence similarity",
    note: "Matryoshka embedding fine-tune for legal-domain retrieval.",
    url: "https://huggingface.co/digo-prayudha/test-modernbert-embed-base-legal-matryoshka-2",
  },
  {
    name: "modernbert-embed-base-miriad",
    tag: "Sentence similarity",
    note: "Embedding fine-tune on a biomedical Q&A corpus.",
    url: "https://huggingface.co/digo-prayudha/test-modernbert-embed-base-miriad",
  },
  {
    name: "Qwen2.5-3B-Reasoning-Unsloth",
    tag: "Text generation",
    note: "Reasoning-focused fine-tune of Qwen2.5-3B.",
    url: "https://huggingface.co/digo-prayudha/Qwen2.5-3B-Reasoning-Unsloth",
  },
  {
    name: "vit-emotion-classification",
    tag: "Image classification",
    note: "Vision Transformer fine-tuned for emotion recognition.",
    url: "https://huggingface.co/digo-prayudha/vit-emotion-classification",
  },
  {
    name: "unsloth-komodo-7B-v2",
    tag: "Text generation",
    note: "Fine-tune of Komodo, an Indonesian-focused 7B LLM.",
    url: "https://huggingface.co/digo-prayudha/unsloth-komodo-7B-v2",
  },
];

function VectorDivider({ count = 14 }) {
  return (
    <div style={{ position: "relative", height: 10, margin: "0 auto", maxWidth: 320, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 1, background: COLORS.line }} />
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          style={{
            position: "relative",
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: COLORS.indigo,
            animation: "vecPulse 3.2s ease-in-out infinite",
            animationDelay: `${i * 0.14}s`,
          }}
        />
      ))}
    </div>
  );
}

function Eyebrow({ children }) {
  return (
    <p
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: COLORS.indigo,
        margin: "0 0 10px",
        fontWeight: 500,
      }}
    >
      {children}
    </p>
  );
}

function SectionShell({ id, children, style }) {
  return (
    <section id={id} style={{ maxWidth: 760, margin: "0 auto", padding: "72px 24px", ...style }}>
      {children}
    </section>
  );
}

function ExternalCard({ href, children, style }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        background: COLORS.card,
        border: `1px solid ${COLORS.line}`,
        borderRadius: 10,
        padding: "18px 20px",
        transition: "border-color 0.15s ease, transform 0.15s ease",
        ...style,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = COLORS.indigo;
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = COLORS.line;
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {children}
    </a>
  );
}

export default function Portfolio() {
  const [progress, setProgress] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  COLORS = darkMode ? DARK_COLORS : LIGHT_COLORS;

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrollable = h.scrollHeight - h.clientHeight;
      setProgress(scrollable > 0 ? (h.scrollTop / scrollable) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", color: COLORS.ink, fontFamily: "'Inter', sans-serif", colorScheme: darkMode ? "dark" : "light", transition: "background 0.2s ease, color 0.2s ease" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        @keyframes vecPulse { 0%, 100% { opacity: 0.25; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.15); } }
        summary::-webkit-details-marker { display: none; }
        .experience-details[open] .experience-chevron { transform: rotate(180deg); }
        .experience-summary:hover { color: ${COLORS.indigo}; }
        @media (max-width: 640px) {
          .nav-secondary { display: none; }
          .nav-shell { padding: 12px 16px !important; }
          .nav-actions { gap: 12px !important; }
        }
        @media (max-width: 380px) {
          .nav-identity-name { display: none; }
        }
        * { box-sizing: border-box; }
        body { margin: 0; }
        html { scroll-behavior: smooth; }
        a { color: inherit; }
      `}</style>

      <div style={{ position: "fixed", top: 0, left: 0, height: 2, background: COLORS.indigo, width: `${progress}%`, zIndex: 50, transition: "width 0.1s linear" }} />

      {/* NAV */}
      <div style={{ position: "sticky", top: 0, zIndex: 40, background: `${COLORS.bg}E6`, backdropFilter: "blur(6px)", borderBottom: `1px solid ${COLORS.line}` }}>
        <div className="nav-shell" style={{ maxWidth: 760, margin: "0 auto", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, fontWeight: 500 }}>
            <img src="/profile.png" alt="Diego Prayudha" style={{ width: 26, height: 26, borderRadius: "50%", objectFit: "cover", border: `1px solid ${COLORS.line}` }} />
            <span className="nav-identity-name">Diego Prayudha</span>
          </div>
          <div className="nav-actions" style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 13, color: COLORS.sub }}>
            <a className="nav-secondary" href="#experience" style={{ textDecoration: "none" }}>Experience</a>
            <a className="nav-secondary" href="#writing" style={{ textDecoration: "none" }}>Writing</a>
            <a className="nav-secondary" href="#models" style={{ textDecoration: "none" }}>Models</a>
            <a href="#contact" style={{ textDecoration: "none" }}>Contact</a>
            <button
              type="button"
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Light mode" : "Dark mode"}
              onClick={() => setDarkMode((value) => !value)}
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 30, height: 30, padding: 0, border: `1px solid ${COLORS.line}`, borderRadius: 8, background: COLORS.card, color: COLORS.ink, cursor: "pointer" }}
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </div>

      {/* HERO */}
      <SectionShell style={{ paddingTop: 96, paddingBottom: 48 }}>
        <img
          src="/profile.png"
          alt="Diego Prayudha"
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            objectFit: "cover",
            display: "block",
            margin: "0 0 24px",
            border: `1px solid ${COLORS.line}`,
          }}
        />
        <Eyebrow>AI Engineer · Jakarta, Indonesia</Eyebrow>
        <h1
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(40px, 7vw, 64px)",
            fontWeight: 500,
            lineHeight: 1.05,
            margin: "0 0 20px",
            letterSpacing: "-0.01em",
          }}
        >
          Diego Prayudha
        </h1>
        <p style={{ fontSize: 18, color: COLORS.sub, maxWidth: 520, lineHeight: 1.6, margin: "0 0 40px" }}>
          I build retrieval, agents, and evaluation systems for LLMs — turning research-grade
          techniques into products that ship.
        </p>

        <VectorDivider />

        <div style={{ display: "flex", gap: 18, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
          {[
            { icon: Mail, label: "Email", href: "mailto:diegoprayudha0@gmail.com" },
            { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/diego-prayudha/" },
            { icon: Github, label: "GitHub", href: "https://github.com/DiegoPrayudha" },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: COLORS.sub, textDecoration: "none" }}
            >
              <Icon size={15} />
              {label}
            </a>
          ))}
        </div>
      </SectionShell>

      {/* ABOUT */}
      <SectionShell style={{ paddingTop: 24, paddingBottom: 24 }}>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: COLORS.ink, maxWidth: 620 }}>
          I'm a Data Scientist and ML Engineer working across NLP, LLM fine-tuning, and
          retrieval-augmented generation. Most of my recent work is agentic — systems that read a
          codebase or a spec and act on it, instead of just answering questions about it. I also
          spend time on the less glamorous half of AI work: cleaning data, evaluating outputs,
          and making sure what gets shipped is actually reliable.
        </p>
      </SectionShell>

      <VectorDivider />

      {/* EXPERIENCE */}
      <SectionShell id="experience">
        <Eyebrow>Experience</Eyebrow>
        <div style={{ position: "relative", marginTop: 24, paddingLeft: 24 }}>
          <div style={{ position: "absolute", left: 4, top: 6, bottom: 6, width: 1, background: COLORS.line }} />
          {EXPERIENCE.map((e, i) => (
            <div key={i} style={{ position: "relative", paddingBottom: i === EXPERIENCE.length - 1 ? 0 : 32 }}>
              <span
                style={{
                  position: "absolute",
                  left: -24,
                  top: 5,
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: i === 0 ? COLORS.indigo : COLORS.bg,
                  border: `2px solid ${COLORS.indigo}`,
                }}
              />
              <details className="experience-details">
                <summary className="experience-summary" style={{ listStyle: "none", cursor: "pointer" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 4 }}>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>
                      {e.role} <span style={{ color: COLORS.sub, fontWeight: 400 }}>· {e.org}</span>
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: COLORS.sub }}>{e.dates}</span>
                      <ChevronDown className="experience-chevron" size={15} style={{ color: COLORS.indigo, transition: "transform 0.2s ease" }} />
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: COLORS.sub }}>{e.note}</p>
                </summary>
                <ul style={{ margin: "16px 0 0", paddingLeft: 18, color: COLORS.sub, fontSize: 13.5, lineHeight: 1.65 }}>
                  {e.highlights.map((highlight) => (
                    <li key={highlight} style={{ marginBottom: 7, paddingLeft: 3 }}>{highlight}</li>
                  ))}
                </ul>
              </details>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* FOCUS */}
      <SectionShell style={{ paddingTop: 0 }}>
        <Eyebrow>Focus</Eyebrow>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12, marginTop: 20 }}>
          {FOCUS_AREAS.map((f) => (
            <div
              key={f.label}
              style={{
                background: COLORS.card,
                border: `1px solid ${COLORS.line}`,
                borderRadius: 10,
                padding: "18px 20px",
              }}
            >
              <p style={{ margin: "0 0 6px", fontWeight: 600, fontSize: 14.5 }}>{f.label}</p>
              <p style={{ margin: 0, fontSize: 13.5, color: COLORS.sub, lineHeight: 1.55 }}>{f.note}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* TOOLS */}
      <SectionShell>
        <Eyebrow>Tools</Eyebrow>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 20 }}>
          {TOOL_GROUPS.map((g) => (
            <div key={g.label}>
              <p style={{ margin: "0 0 6px", fontSize: 13, color: COLORS.sub, fontWeight: 500 }}>{g.label}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {g.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      padding: "7px 10px",
                      border: `1px solid ${COLORS.line}`,
                      borderRadius: 8,
                      background: COLORS.card,
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 12,
                      color: COLORS.ink,
                    }}
                  >
                    <ToolIcon name={item} group={g.label} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionShell>

      <VectorDivider />

      {/* WRITING */}
      <SectionShell id="writing">
        <Eyebrow>Writing</Eyebrow>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
          {ARTICLES.map((a) => (
            <ExternalCard href={a.url} key={a.title}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <p style={{ margin: "0 0 6px", fontWeight: 600, fontSize: 15 }}>{a.title}</p>
                  <p style={{ margin: 0, fontSize: 13.5, color: COLORS.sub, lineHeight: 1.55 }}>{a.blurb}</p>
                </div>
                <ArrowUpRight size={16} style={{ flexShrink: 0, marginTop: 3, color: COLORS.sub }} />
              </div>
              <p style={{ margin: "10px 0 0", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: COLORS.sub }}>{a.date} · Medium</p>
            </ExternalCard>
          ))}
        </div>
      </SectionShell>

      {/* MODELS */}
      <SectionShell id="models">
        <Eyebrow>Fine-tuned models</Eyebrow>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, marginTop: 20 }}>
          {MODELS.map((m) => (
            <ExternalCard href={m.url} key={m.name} style={{ padding: "16px 18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: 13.5, fontFamily: "'IBM Plex Mono', monospace" }}>{m.name}</p>
                <ExternalLink size={13} style={{ flexShrink: 0, marginTop: 2, color: COLORS.sub }} />
              </div>
              <span
                style={{
                  display: "inline-block",
                  fontSize: 11,
                  color: COLORS.indigo,
                  border: `1px solid ${COLORS.indigo}`,
                  borderRadius: 20,
                  padding: "2px 8px",
                  marginBottom: 8,
                }}
              >
                {m.tag}
              </span>
              <p style={{ margin: 0, fontSize: 13, color: COLORS.sub, lineHeight: 1.5 }}>{m.note}</p>
            </ExternalCard>
          ))}
        </div>
      </SectionShell>

      <VectorDivider />

      {/* CONTACT */}
      <SectionShell id="contact" style={{ textAlign: "center", paddingTop: 72, paddingBottom: 96 }}>
        <Eyebrow>Contact</Eyebrow>
        <p style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(28px, 5vw, 40px)", fontWeight: 500, margin: "0 0 24px" }}>
          Let's talk.
        </p>
        <a
          href="mailto:diegoprayudha0@gmail.com"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 16,
            color: COLORS.indigo,
            textDecoration: "none",
            fontWeight: 500,
            borderBottom: `1px solid ${COLORS.indigo}`,
            paddingBottom: 4,
          }}
        >
          <Mail size={16} />
          diegoprayudha0@gmail.com
        </a>
        <div style={{ display: "flex", gap: 22, justifyContent: "center", marginTop: 28 }}>
          {[
            { label: "LinkedIn", href: "https://linkedin.com/in/diego-prayudha/" },
            { label: "GitHub", href: "https://github.com/DiegoPrayudha" },
            { label: "HuggingFace", href: "https://huggingface.co/digo-prayudha" },
            { label: "Medium", href: "https://medium.com/@diegoprayudha1" },
          ].map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={{ fontSize: 13, color: COLORS.sub, textDecoration: "none" }}>
              {l.label}
            </a>
          ))}
        </div>
        <p style={{ marginTop: 56, fontSize: 12, color: COLORS.sub, fontFamily: "'IBM Plex Mono', monospace" }}>
          © {new Date().getFullYear()} Diego Prayudha
        </p>
      </SectionShell>
    </div>
  );
}

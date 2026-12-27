import Nav from "./components/Nav";
import Effects from "./components/Effects";
import Reveal from "./components/Reveal";
import HeroVisual from "./components/HeroVisual";
import EmailCopy from "./components/EmailCopy";
import {
  GitHub,
  LinkedIn,
  LeetCode,
  Mail,
  Terminal,
  Brain,
  Layout,
  ArrowUpRight,
  Trophy,
  Star,
  Check,
} from "./components/Icons";

const EMAIL = "svshsingh9@gmail.com";
const GH = "https://github.com/SvshSingh";
const LI = "https://www.linkedin.com/in/sourav-singh-288930231";
const LC = "https://leetcode.com/svshsingh";
const REPO_CUSTODIAN = "https://github.com/SvshSingh/Custodian";
const REPO_MCPX = "https://github.com/SvshSingh/MCP-X";
const REPO_BUILDFOLIO = "https://github.com/SvshSingh/Buildfolio";
const REPO_WARDROBE = "https://github.com/SvshSingh/Wardrobe-Wizard";
const REPO_ACQUISITIONIQ = "https://github.com/SvshSingh/acquisition-iq";
const REPO_INTERVIEWIO = "https://github.com/SvshSingh/Interview.io";
const REPO_CODESAVVY = "https://github.com/SvshSingh/codesavvy";
const REPO_REQUESTAPP = "https://github.com/SvshSingh/Request-App";
const REPO_APIGEE = "https://github.com/SvshSingh/apigee-agent-gateway";
const REPO_FLEETDATA = "https://github.com/SvshSingh/fleet-data-ai-platform";
const REPO_FLEETBACKEND = "https://github.com/SvshSingh/fleet-management-backend";
const REPO_TWIGGY = "https://github.com/SvshSingh/twiggy-genie";

const OSS = [
  {
    repo: "fossasia/voxbento",
    lang: "JavaScript",
    what: "The live audio sender could not connect on a default setup, because it sent its WebRTC offer before any network candidates existed. It now waits for them.",
    ref: "#1539",
    href: "https://github.com/fossasia/voxbento/pull/1539",
  },
  {
    repo: "OpenPrinting/libcupsfilters",
    lang: "C",
    what: "One wrong weight in the RGB color-cube interpolation made more than half of the sampled colors too dark or too light.",
    ref: "#498",
    href: "https://github.com/OpenPrinting/libcupsfilters/pull/498",
  },
  {
    repo: "spdx/ntia-conformance-checker",
    lang: "Python",
    what: "The BSI source code check accepted any external reference. It now requires a source artifact or repository link.",
    ref: "#515",
    href: "https://github.com/spdx/ntia-conformance-checker/pull/515",
  },
  {
    repo: "schemalabz/opencouncil",
    lang: "TypeScript",
    what: "Shared images that fail to render return a clean error instead of a dropped connection, plus fixes to council decision pages.",
    ref: "4 PRs",
    href: "https://github.com/schemalabz/opencouncil/pulls?q=is%3Apr+is%3Amerged+author%3ASvshSingh",
  },
  {
    repo: "scikit-hep/histoprint",
    lang: "Python",
    what: "Histograms with negative bins drew bars past the edge of the plot and over each other.",
    ref: "#195",
    href: "https://github.com/scikit-hep/histoprint/pull/195",
  },
  {
    repo: "edulinq/lms-toolkit",
    lang: "Python",
    what: "A duplicated name silently picked the first matching student or group. It now raises an error.",
    ref: "#60",
    href: "https://github.com/edulinq/lms-toolkit/pull/60",
  },
  {
    repo: "KathiraveluLab/DREAMS",
    lang: "Python",
    what: "The profile page crashed on posts without a sentiment, plus a chart label and test isolation fix.",
    ref: "3 PRs",
    href: "https://github.com/KathiraveluLab/DREAMS/pulls?q=is%3Apr+is%3Amerged+author%3ASvshSingh",
  },
  {
    repo: "mxsm/rocketmq-rust",
    lang: "Rust",
    what: "Corrected documentation that described two separate counter updates as one atomic step.",
    ref: "#14867",
    href: "https://github.com/mxsm/rocketmq-rust/pull/14867",
  },
];

export default function Home() {
  return (
    <>
      <Effects />
      <Nav />

      <main className="container">
        {/* HERO */}
        <section id="hero">
          <div className="hero-grid">
            <div className="hero-left">
              <div className="hero-eyebrow">
                <span className="dot" /> Ranchi, India
                <span className="dot" /> <b>Open to Backend and SDE roles</b>
              </div>
              <h1 className="hero-name">
                Sourav <span className="grad-text">Singh</span>
              </h1>
              <div className="hero-role">
                I build <span className="w">low-latency systems</span>,{" "}
                <span className="w">multi-agent AI</span>, and{" "}
                <span className="w">full-stack products</span>.
              </div>
              <p className="hero-desc">
                Software engineer working across the stack — from{" "}
                <b>sub-millisecond C++ trading gateways</b> and{" "}
                <b>TLS/ACME certificate infrastructure</b> to{" "}
                <b>MCP multi-agent orchestration</b> and production React. I care
                about correctness, latency, and code that ships.
              </p>
              <div className="hero-cta">
                <a className="btn btn-primary" href="#contact">
                  Get in touch →
                </a>
                <a className="btn btn-ghost" href="/resume.pdf" target="_blank" rel="noopener">
                  Download CV
                </a>
              </div>
              <div className="socials">
                <a href={GH} target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">
                  <GitHub />
                </a>
                <a href={LI} target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">
                  <LinkedIn />
                </a>
                <a href={LC} target="_blank" rel="noopener" aria-label="LeetCode" title="LeetCode">
                  <LeetCode />
                </a>
                <a href={`mailto:${EMAIL}`} aria-label="Email" title="Email">
                  <Mail />
                </a>
              </div>
            </div>
            <HeroVisual />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about">
          <Reveal className="sec-head">
            <div className="eyebrow mono">01 — About</div>
            <h2>Engineer across three worlds.</h2>
          </Reveal>
          <div className="about-grid">
            <Reveal className="about-body">
              <p className="about-lead">
                I like problems where{" "}
                <span className="m">correctness and latency both matter</span> —
                and I&apos;ve built for all three sides of the stack.
              </p>
              <p style={{ marginTop: 20 }}>
                Most recently I shipped production code at <b>UKG</b> on a
                multi-tenant recruiting SaaS, before that I engineered a{" "}
                <b>C++ crypto-exchange gateway</b> at Go Quant handling 750+
                trading pairs at 0.5&nbsp;ms per message. Alongside internships I
                build systems from specs — a <b>TLS/ACME</b> certificate service
                straight from RFC&nbsp;8555, and a{" "}
                <b>multi-agent MCP orchestrator</b> with 492 tests.
              </p>
              <p>
                I completed my{" "}
                <b>IMSc in Mathematics &amp; Computing</b> at BIT Mesra in June
                2026 and I&apos;m looking for backend and software engineering
                roles where I can go deep on infrastructure and AI systems.
              </p>
            </Reveal>
            <Reveal className="pillars">
              <div className="pillar">
                <div className="pico">
                  <Terminal width={20} height={20} />
                </div>
                <h3>Systems &amp; Backend</h3>
                <p>
                  Low-latency, protocol-level engineering — C++ WebSocket
                  gateways, order-management systems, TLS/ACME, and
                  high-throughput data codecs.
                </p>
                <div className="taglist">
                  <span className="tag">C++</span>
                  <span className="tag">SIMDJSON</span>
                  <span className="tag">FastAPI</span>
                  <span className="tag">WebSockets</span>
                  <span className="tag">X.509</span>
                </div>
              </div>
              <div className="pillar">
                <div className="pico">
                  <Brain width={20} height={20} />
                </div>
                <h3>AI &amp; ML</h3>
                <p>
                  Multi-agent orchestration over MCP, RAG &amp; LangChain
                  pipelines, and applied deep learning — from LSTM fleet
                  optimization to task-DAG planners.
                </p>
                <div className="taglist">
                  <span className="tag">MCP</span>
                  <span className="tag">Multi-Agent</span>
                  <span className="tag">RAG</span>
                  <span className="tag">LangChain</span>
                  <span className="tag">PyTorch</span>
                </div>
              </div>
              <div className="pillar">
                <div className="pico">
                  <Layout width={20} height={20} />
                </div>
                <h3>Full-Stack</h3>
                <p>
                  Production React &amp; TypeScript front-ends, Node &amp;
                  ASP.NET services, Postgres/Mongo data layers — with
                  accessibility and testing built in.
                </p>
                <div className="taglist">
                  <span className="tag">React</span>
                  <span className="tag">TypeScript</span>
                  <span className="tag">Node.js</span>
                  <span className="tag">PostgreSQL</span>
                  <span className="tag">Docker</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <Reveal className="sec-head">
            <div className="eyebrow mono">02 — Experience</div>
            <h2>Where I&apos;ve built.</h2>
            <p>
              Four internships across enterprise SaaS, high-frequency trading,
              and industrial AI.
            </p>
          </Reveal>
          <div className="timeline">
            <Reveal>
              <article className="job">
                <div className="when">
                  Jan 2026 — Jul 2026
                  <span className="loc">Pune · Onsite</span>
                </div>
                <div>
                  <h3>Software Development Engineer Intern</h3>
                  <div className="co">UKG · Ultimate Kronos Group</div>
                  <ul>
                    <li>
                      Resolved <b>6+ production defects</b> across UKG Pro
                      Recruiting&apos;s multi-tenant SaaS — offer-letter PDF
                      rendering, duplicate-offer prevention, search re-indexing,
                      iText8 workflows and MongoDB aggregates.
                    </li>
                    <li>
                      Shipped <b>14+ merged PRs</b> to production, engineered{" "}
                      <b>80+ end-to-end UI tests</b> in C#/NUnit, and built Claude
                      Code Skills that automate test authoring. Contributed to
                      the Knockout.js to React migration and its WCAG/ARIA
                      accessibility.
                    </li>
                  </ul>
                  <div className="taglist jtags">
                    <span className="tag">React</span>
                    <span className="tag">C#/NUnit</span>
                    <span className="tag">MongoDB</span>
                    <span className="tag">iText8</span>
                    <span className="tag">ASP.NET</span>
                  </div>
                </div>
              </article>
            </Reveal>
            <Reveal>
              <article className="job">
                <div className="when">
                  May 2025 — Jul 2025
                  <span className="loc">Remote</span>
                </div>
                <div>
                  <h3>Backend Developer Intern</h3>
                  <div className="co">Go Quant</div>
                  <ul>
                    <li>
                      Designed a <b>cryptocurrency exchange gateway</b>{" "}
                      integrating Bitget via C++ WebSocket APIs — real-time
                      market-data streaming and order execution across{" "}
                      <b>750+ trading pairs</b> for institutional clients.
                    </li>
                    <li>
                      Optimized low-latency infrastructure with <b>SIMDJSON</b>{" "}
                      market-data codecs and an order-management system, hitting{" "}
                      <b>0.5&nbsp;ms per-message</b> processing latency while
                      cutting parsing overhead.
                    </li>
                  </ul>
                  <div className="taglist jtags">
                    <span className="tag">C++</span>
                    <span className="tag">WebSockets</span>
                    <span className="tag">SIMDJSON</span>
                    <span className="tag">OMS</span>
                    <span className="tag">Bitget API</span>
                  </div>
                </div>
              </article>
            </Reveal>
            <Reveal>
              <article className="job">
                <div className="when">
                  Jun 2024 — Jul 2024
                  <span className="loc">Jamshedpur · Onsite</span>
                </div>
                <div>
                  <h3>AI-ML Intern</h3>
                  <div className="co">Tata Motors</div>
                  <ul>
                    <li>
                      Developed an <b>LSTM-based fleet-optimization engine</b>{" "}
                      delivering <b>16% efficiency</b> gains and{" "}
                      <b>12% cost reduction</b> under carbon-emission compliance
                      constraints.
                    </li>
                    <li>
                      Integrated vehicle, fuel and cost datasets with a 2-person
                      team, improving decision-making accuracy by <b>15%</b> and
                      aligning outputs with supply-chain requirements.
                    </li>
                  </ul>
                  <div className="taglist jtags">
                    <span className="tag">LSTM</span>
                    <span className="tag">PyTorch</span>
                    <span className="tag">Time-Series</span>
                    <span className="tag">Python</span>
                  </div>
                </div>
              </article>
            </Reveal>
            <Reveal>
              <article className="job">
                <div className="when">
                  May 2023 — Jul 2023
                  <span className="loc">Jamshedpur · Onsite</span>
                </div>
                <div>
                  <h3>Data Analyst Intern</h3>
                  <div className="co">Tata Steel</div>
                  <ul>
                    <li>
                      Built a Python <b>ETL pipeline</b> with pandas &amp; SQL to
                      ingest, clean and engineer blast-furnace sensor data —
                      improving consistency and enabling <b>3× faster</b>{" "}
                      analytics.
                    </li>
                    <li>
                      Implemented predictive-maintenance models (Random Forest,
                      Logistic Regression) reaching <b>87% accuracy</b> in
                      failure detection to support furnace decisions.
                    </li>
                  </ul>
                  <div className="taglist jtags">
                    <span className="tag">pandas</span>
                    <span className="tag">SQL</span>
                    <span className="tag">scikit-learn</span>
                    <span className="tag">ETL</span>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <Reveal className="sec-head">
            <div className="eyebrow mono">03 — Projects</div>
            <h2>Things I&apos;ve built from the spec up.</h2>
            <p>
              Systems built for correctness — implemented straight from RFCs and
              protocols, with real test coverage.
            </p>
          </Reveal>

          <Reveal>
            <div className="proj alt">
              <div className="pbody">
                <div className="kick mono">
                  <span>◆ Featured</span> · Aug 2026
                </div>
                <h3>Custodian</h3>
                <p className="pdesc">
                  A <b>TLS certificate lifecycle service</b> implementing{" "}
                  <b>ACME (RFC 8555)</b> from the specification — issuing real
                  certificates through JWS-signed requests and HTTP-01 domain
                  validation against Let&apos;s Encrypt&apos;s Pebble CA.
                </p>
                <p className="pdesc">
                  A two-pass <b>TLS probe</b> reads the expired and self-signed
                  certificates that a verifying handshake rejects, and feeds a
                  deterministic <b>X.509 risk engine</b> that scores expiry
                  urgency and hygiene independently.
                </p>
                <div className="chips">
                  <span className="chip">
                    <span className="cn">RFC</span> 8555
                  </span>
                  <span className="chip">
                    <span className="cn">118</span> tests
                  </span>
                  <span className="chip">
                    <span className="cn">84%</span> coverage
                  </span>
                </div>
                <div className="plinks">
                  <a href={REPO_CUSTODIAN} target="_blank" rel="noopener">
                    <GitHub width={15} height={15} /> Source
                  </a>
                </div>
              </div>
              <div className="pvis">
                <div className="code-card">
                  <div className="cline">
                    <span className="c"># issue a cert straight from the RFC</span>
                  </div>
                  <div className="cline">
                    <span className="k">order</span> = acme.
                    <span className="f">new_order</span>(
                    <span className="s">&quot;api.example.dev&quot;</span>)
                  </div>
                  <div className="cline">
                    <span className="k">chal</span> = order.
                    <span className="f">http01</span>() <span className="c"># JWS-signed</span>
                  </div>
                  <div className="cline">
                    <span className="k">cert</span> = order.
                    <span className="f">finalize</span>(csr)
                  </div>
                  <div className="cline">
                    <span className="c"># → risk engine</span>
                  </div>
                  <div className="cline">
                    risk = <span className="f">score</span>(cert){" "}
                    <span className="c"># expiry + hygiene</span>
                  </div>
                </div>
                <div className="stat-tiles">
                  <div className="st">
                    <div className="v">2-pass</div>
                    <div className="k">TLS probe</div>
                  </div>
                  <div className="st">
                    <div className="v">deterministic</div>
                    <div className="k">risk scoring</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="proj">
              <div className="pbody">
                <div className="kick mono">
                  <span>◆ Featured</span> · Sep 2026
                </div>
                <h3>MCP-X</h3>
                <p className="pdesc">
                  A <b>multi-agent orchestrator</b> that compiles
                  natural-language goals into a <b>Zod-validated task DAG</b>,
                  dispatching topological waves concurrently to capability-scoped{" "}
                  <b>MCP specialists</b> with runtime-enforced tool ownership.
                </p>
                <p className="pdesc">
                  Bounded <b>replanning</b> runs over an append-only event log
                  with derived state, so JSONL replay reuses the live execution
                  path — scored across 15 golden scenarios.
                </p>
                <div className="chips">
                  <span className="chip">
                    <span className="cn">492</span> tests
                  </span>
                  <span className="chip">
                    <span className="cn">98.9%</span> coverage
                  </span>
                  <span className="chip">
                    <span className="cn">14/15</span> eval scenarios
                  </span>
                </div>
                <div className="plinks">
                  <a href={REPO_MCPX} target="_blank" rel="noopener">
                    <GitHub width={15} height={15} /> Source
                  </a>
                </div>
              </div>
              <div className="pvis">
                <div className="code-card">
                  <div className="cline">
                    <span className="c"># goal → DAG → concurrent waves</span>
                  </div>
                  <div className="cline">
                    <span className="k">dag</span> = <span className="f">plan</span>(
                    <span className="s">&quot;analyze repo &amp; open PR&quot;</span>)
                  </div>
                  <div className="cline">
                    <span className="k">for</span> wave <span className="k">in</span>{" "}
                    dag.<span className="f">topo</span>():
                  </div>
                  <div className="cline">
                    {"  "}
                    <span className="f">dispatch</span>(wave){" "}
                    <span className="c"># scoped MCP tools</span>
                  </div>
                  <div className="cline">
                    <span className="c"># replan from append-only log</span>
                  </div>
                  <div className="cline">
                    <span className="f">replay</span>(events.jsonl)
                  </div>
                </div>
                <div className="stat-tiles">
                  <div className="st">
                    <div className="v">Zod DAG</div>
                    <div className="k">typed plans</div>
                  </div>
                  <div className="st">
                    <div className="v">event-sourced</div>
                    <div className="k">replay engine</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="proj alt">
              <div className="pbody">
                <div className="kick mono">
                  <span>◆ Featured</span> · Dec 2026
                </div>
                <h3>Apigee Agent Gateway</h3>
                <p className="pdesc">
                  An <b>API gateway for AI agents</b>. Apigee sits in front of
                  two APIs and an LLM endpoint, and decides what each agent may
                  call, how often, how many model tokens it may use, and which
                  customer data it sees.
                </p>
                <p className="pdesc">
                  <b>OAuth 2.0</b> scopes per agent, signed one-minute{" "}
                  <b>JWTs</b> to the backends, LLM token quotas, prompt caching
                  and custom Java and JavaScript policies that redact personal
                  data. The backends deploy to <b>Kubernetes</b> with Terraform
                  in CI.
                </p>
                <div className="chips">
                  <span className="chip">
                    <span className="cn">25</span> tests on Apigee&apos;s runtime
                  </span>
                  <span className="chip">
                    <span className="cn">31 ms</span> median overhead
                  </span>
                </div>
                <div className="plinks">
                  <a href={REPO_APIGEE} target="_blank" rel="noopener">
                    <GitHub width={15} height={15} /> Source
                  </a>
                </div>
              </div>
              <div className="pvis">
                <div className="code-card">
                  <div className="cline">
                    <span className="c"># the gateway decides, not the agent</span>
                  </div>
                  <div className="cline">
                    <span className="k">reader-agent</span>{"   "}read robots, orders
                  </div>
                  <div className="cline">
                    <span className="k">operator-agent</span> + command robots
                  </div>
                  <div className="cline">
                    <span className="k">support-agent</span>{"  "}+ contact details
                  </div>
                  <div className="cline">
                    <span className="k">trial-agent</span>{"    "}100 LLM tokens/min
                  </div>
                </div>
                <div className="stat-tiles">
                  <div className="st">
                    <div className="v">30 ms</div>
                    <div className="k">cached LLM prompt</div>
                  </div>
                  <div className="st">
                    <div className="v">MCP</div>
                    <div className="k">tools for every agent</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="proj">
              <div className="pbody">
                <div className="kick mono">
                  <span>◆ Featured</span> · Dec 2026
                </div>
                <h3>Fleet Data &amp; AI Platform</h3>
                <p className="pdesc">
                  A <b>telemetry data platform</b> for a simulated robot fleet:
                  an <b>Apache Beam</b> pipeline that validates, de-duplicates
                  and windows events, a partitioned <b>BigQuery</b> warehouse,
                  and an API that answers questions with checked SQL.
                </p>
                <p className="pdesc">
                  Partitioning and clustering cut the data scanned per query by
                  87–99%. A <b>BigQuery ML</b> model warned of 52 of 68
                  simulated breakdowns in the hour before they happened. The
                  pipeline and API run locally and in CI.
                </p>
                <div className="chips">
                  <span className="chip">
                    <span className="cn">1.27M</span> simulated events
                  </span>
                  <span className="chip">
                    <span className="cn">62</span> tests
                  </span>
                </div>
                <div className="plinks">
                  <a href={REPO_FLEETDATA} target="_blank" rel="noopener">
                    <GitHub width={15} height={15} /> Source
                  </a>
                </div>
              </div>
              <div className="pvis">
                <div className="code-card">
                  <div className="cline">
                    <span className="c"># one robot, one day</span>
                  </div>
                  <div className="cline">
                    plain table{"    "}<span className="s">35.5 MB</span> scanned
                  </div>
                  <div className="cline">
                    partitioned{"    "}<span className="s">0.4 MB</span> scanned
                  </div>
                  <div className="cline">
                    <span className="c"># whole fleet, seven days</span>
                  </div>
                  <div className="cline">
                    plain table{"    "}<span className="s">25.3 MB</span> scanned
                  </div>
                  <div className="cline">
                    partitioned{"    "}<span className="s">3.2 MB</span> scanned
                  </div>
                </div>
                <div className="stat-tiles">
                  <div className="st">
                    <div className="v">98.9%</div>
                    <div className="k">less data scanned</div>
                  </div>
                  <div className="st">
                    <div className="v">52 / 68</div>
                    <div className="k">breakdowns flagged</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="proj alt">
              <div className="pbody">
                <div className="kick mono">
                  <span>◆ Featured</span> · Sep 2026
                </div>
                <h3>AcquisitionIQ</h3>
                <p className="pdesc">
                  An <b>explainable acquisition-fit layer</b> for SaaSquatch
                  Leads — scores a company 0–100 as a search-fund acquisition
                  target, not a sales lead, across six weighted factors:
                  succession pressure, buy-box fit, digital-modernization
                  upside, niche fragmentation, contactability, and liveness.
                </p>
                <p className="pdesc">
                  Every score shows its work — subscore, weight, evidence
                  sentence, and source link per factor — plus a{" "}
                  <b>thesis-coverage</b> figure so a 78 backed by 40% of
                  evidence reads differently from one backed by 95%. The
                  engine is <b>deterministic with no LLM</b> in the scoring
                  path, and a fixture keeps the Python and TypeScript
                  implementations provably in agreement.
                </p>
                <div className="chips">
                  <span className="chip">
                    <span className="cn">292</span> backend tests
                  </span>
                  <span className="chip">
                    <span className="cn">64</span> frontend tests
                  </span>
                  <span className="chip">
                    <span className="cn">6</span> weighted factors
                  </span>
                </div>
                <div className="plinks">
                  <a href={REPO_ACQUISITIONIQ} target="_blank" rel="noopener">
                    <GitHub width={15} height={15} /> Source
                  </a>
                </div>
              </div>
              <div className="pvis">
                <div className="code-card">
                  <div className="cline">
                    <span className="c"># score a target, evidence attached</span>
                  </div>
                  <div className="cline">
                    <span className="k">fit</span> = <span className="f">score</span>(company)
                  </div>
                  <div className="cline">
                    <span className="k">for</span> f <span className="k">in</span> fit.factors:
                  </div>
                  <div className="cline">
                    {"  "}f.subscore, f.evidence, f.source
                  </div>
                  <div className="cline">
                    <span className="c"># same input, same score — always</span>
                  </div>
                  <div className="cline">
                    coverage = fit.<span className="f">thesis_coverage</span>
                  </div>
                </div>
                <div className="stat-tiles">
                  <div className="st">
                    <div className="v">deterministic</div>
                    <div className="k">no LLM in scoring</div>
                  </div>
                  <div className="st">
                    <div className="v">2 languages</div>
                    <div className="k">fixture-pinned parity</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="proj">
              <div className="pbody">
                <div className="kick mono">
                  <span>◆ Featured</span> · Aug 2026
                </div>
                <h3>Buildfolio</h3>
                <p className="pdesc">
                  Turns a resume into a <b>published developer portfolio</b>{" "}
                  in one click — a guided wizard walks through 12 templates
                  and publishes a public page at <b>/p/&lt;username&gt;</b>,
                  backed by Next.js 16 and Supabase.
                </p>
                <p className="pdesc">
                  Sign-in is fully <b>passwordless</b> — magic links via
                  Supabase OTP, with both PKCE and default email-template link
                  formats handled and failures routed to a visible error
                  state instead of a silent bounce. An <b>npm run doctor</b>{" "}
                  script catches a bad env, a deleted Supabase project, or a
                  missing schema before it reaches a user.
                </p>
                <div className="chips">
                  <span className="chip">
                    <span className="cn">12</span> templates
                  </span>
                  <span className="chip">
                    <span className="cn">Next.js 16</span> app router
                  </span>
                  <span className="chip">
                    <span className="cn">passwordless</span> auth
                  </span>
                </div>
                <div className="plinks">
                  <a href={REPO_BUILDFOLIO} target="_blank" rel="noopener">
                    <GitHub width={15} height={15} /> Source
                  </a>
                </div>
              </div>
              <div className="pvis">
                <div className="code-card">
                  <div className="cline">
                    <span className="c"># resume in, published portfolio out</span>
                  </div>
                  <div className="cline">
                    <span className="k">draft</span> = wizard.<span className="f">fromResume</span>(pdf)
                  </div>
                  <div className="cline">
                    <span className="k">page</span> = <span className="f">publish</span>(draft, template)
                  </div>
                  <div className="cline">
                    <span className="c"># passwordless — no password to leak</span>
                  </div>
                  <div className="cline">
                    <span className="k">await</span> <span className="f">signInWithOtp</span>({"{"} email {"}"})
                  </div>
                </div>
                <div className="stat-tiles">
                  <div className="st">
                    <div className="v">12</div>
                    <div className="k">portfolio templates</div>
                  </div>
                  <div className="st">
                    <div className="v">/p/&lt;user&gt;</div>
                    <div className="k">public page per user</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="proj alt">
              <div className="pbody">
                <div className="kick mono">
                  <span>◆ Featured</span> · Jul 2024
                </div>
                <h3>Wardrobe Wizard</h3>
                <p className="pdesc">
                  An <b>AI-powered wardrobe assistant</b> — upload or
                  drag-and-drop clothes into a virtual closet, pick a style,
                  and <b>GPT-4o</b> generates ranked outfit combinations with
                  a score and a short rationale for each.
                </p>
                <p className="pdesc">
                  React and SASS on the front end, a Node/Express API in
                  between, and <b>IndexedDB</b> persisting images and outfit
                  history entirely client-side — no server-side storage of
                  anyone&apos;s wardrobe.
                </p>
                <div className="chips">
                  <span className="chip">
                    <span className="cn">GPT-4o</span> advisor
                  </span>
                  <span className="chip">
                    <span className="cn">IndexedDB</span> storage
                  </span>
                  <span className="chip">
                    <span className="cn">Express</span> API
                  </span>
                </div>
                <div className="plinks">
                  <a href={REPO_WARDROBE} target="_blank" rel="noopener">
                    <GitHub width={15} height={15} /> Source
                  </a>
                </div>
              </div>
              <div className="pvis">
                <div className="code-card">
                  <div className="cline">
                    <span className="c"># closet in, ranked outfits out</span>
                  </div>
                  <div className="cline">
                    <span className="k">closet</span> = <span className="f">upload</span>(images)
                  </div>
                  <div className="cline">
                    <span className="k">looks</span> = advisor.<span className="f">recommend</span>(closet, style)
                  </div>
                  <div className="cline">
                    <span className="c"># GPT-4o scores + explains each look</span>
                  </div>
                  <div className="cline">
                    <span className="k">for</span> look <span className="k">in</span> looks: look.score, look.why
                  </div>
                </div>
                <div className="stat-tiles">
                  <div className="st">
                    <div className="v">client-side</div>
                    <div className="k">closet storage</div>
                  </div>
                  <div className="st">
                    <div className="v">ranked</div>
                    <div className="k">outfit recommendations</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="more-grid">
            <a className="mini" href={REPO_TWIGGY} target="_blank" rel="noopener">
              <div className="top">
                <Brain width={20} height={20} />
                <ArrowUpRight width={16} height={16} />
              </div>
              <h4>Twiggy Genie</h4>
              <p>
                Order food by chat or from any MCP client. Diet, allergy, budget
                and consent rules are enforced on the server, so no assistant
                can talk its way past them.
              </p>
              <div className="mt">
                <span className="tag">TypeScript</span>
                <span className="tag">MCP</span>
              </div>
            </a>
            <a className="mini" href={REPO_FLEETBACKEND} target="_blank" rel="noopener">
              <div className="top">
                <Terminal width={20} height={20} />
                <ArrowUpRight width={16} height={16} />
              </div>
              <h4>Fleet Telemetry Backend</h4>
              <p>
                MQTT telemetry from eight simulated robots, held as one versioned
                state and served over WebSocket and REST that always agree.
              </p>
              <div className="mt">
                <span className="tag">FastAPI</span>
                <span className="tag">MQTT</span>
              </div>
            </a>
            <a className="mini" href={REPO_INTERVIEWIO} target="_blank" rel="noopener">
              <div className="top">
                <Brain width={20} height={20} />
                <ArrowUpRight width={16} height={16} />
              </div>
              <h4>Interview.io</h4>
              <p>
                AI interview platform that asks questions, evaluates answers,
                generates follow-ups, and scores fluency and grammar.
              </p>
              <div className="mt">
                <span className="tag">Python</span>
                <span className="tag">NLP</span>
              </div>
            </a>
            <a className="mini" href={REPO_CODESAVVY} target="_blank" rel="noopener">
              <div className="top">
                <Terminal width={20} height={20} />
                <ArrowUpRight width={16} height={16} />
              </div>
              <h4>Codesavvy</h4>
              <p>
                Competitive-programming platform — Next.js and a Monaco
                editor, Judge0-powered execution, a leaderboard, and a
                background judging worker.
              </p>
              <div className="mt">
                <span className="tag">Next.js</span>
                <span className="tag">Judge0</span>
              </div>
            </a>
            <a className="mini" href={REPO_REQUESTAPP} target="_blank" rel="noopener">
              <div className="top">
                <Check width={20} height={20} />
                <ArrowUpRight width={16} height={16} />
              </div>
              <h4>Request Approval System</h4>
              <p>
                Async approval workflow for leave and reimbursement requests —
                Flutter front end, Firebase/Firestore for real-time status
                across requester, approver and admin roles.
              </p>
              <div className="mt">
                <span className="tag">Flutter</span>
                <span className="tag">Firebase</span>
              </div>
            </a>
            <a className="mini" href={GH} target="_blank" rel="noopener">
              <div className="top">
                <GitHub width={20} height={20} />
                <ArrowUpRight width={16} height={16} />
              </div>
              <h4>More on GitHub</h4>
              <p>
                Explore the rest of my open-source work, experiments and course
                projects on GitHub.
              </p>
              <div className="mt">
                <span className="tag">github.com/SvshSingh</span>
              </div>
            </a>
          </Reveal>
        </section>

        {/* OPEN SOURCE */}
        <section id="opensource">
          <Reveal className="sec-head">
            <div className="eyebrow mono">04 — Open source</div>
            <h2>Fixes merged upstream.</h2>
            <p>
              13 pull requests merged across 8 projects in December 2026.
            </p>
          </Reveal>
          <Reveal className="oss-list">
            {OSS.map((o) => (
              <a className="oss" key={o.repo} href={o.href} target="_blank" rel="noopener">
                <span className="oss-repo">
                  {o.repo}
                  <span className="oss-lang">{o.lang}</span>
                </span>
                <span className="oss-what">{o.what}</span>
                <span className="oss-ref">
                  {o.ref} <ArrowUpRight width={14} height={14} />
                </span>
              </a>
            ))}
          </Reveal>
          <p className="oss-note">
            In review: fixes to Google&apos;s{" "}
            <a href="https://github.com/apigee/apigeelint/pulls?q=is%3Apr+author%3ASvshSingh" target="_blank" rel="noopener">
              apigeelint
            </a>{" "}
            and{" "}
            <a href="https://github.com/googleapis/google-cloud-python/pulls?q=is%3Apr+author%3ASvshSingh" target="_blank" rel="noopener">
              BigQuery Python client
            </a>
            .
          </p>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <Reveal className="sec-head">
            <div className="eyebrow mono">05 — Skills</div>
            <h2>The toolbox.</h2>
          </Reveal>
          <div className="skills-grid">
            <Reveal className="skillcard">
              <h4>Languages</h4>
              <div className="chips2">
                {["C++", "Python", "Java", "C#", "JavaScript", "TypeScript", "SQL"].map((s) => (
                  <span className="s-chip" key={s}>{s}</span>
                ))}
              </div>
            </Reveal>
            <Reveal className="skillcard">
              <h4>Frameworks &amp; Libraries</h4>
              <div className="chips2">
                {["React.js", "Node.js", "FastAPI", "ASP.NET Core", "GraphQL", "Apache Beam", "Zod", "Vitest", "NUnit"].map((s) => (
                  <span className="s-chip" key={s}>{s}</span>
                ))}
              </div>
            </Reveal>
            <Reveal className="skillcard">
              <h4>AI / ML</h4>
              <div className="chips2">
                {["MCP", "Multi-Agent Orchestration", "LLM Evaluation", "RAG", "LangChain", "NLP", "Deep Learning", "Hugging Face", "Kaggle"].map((s) => (
                  <span className="s-chip" key={s}>{s}</span>
                ))}
              </div>
            </Reveal>
            <Reveal className="skillcard">
              <h4>Infra, Cloud &amp; Tools</h4>
              <div className="chips2">
                {["Docker", "Kubernetes", "Terraform", "Apigee", "GCP", "BigQuery", "AWS EC2", "PostgreSQL", "MongoDB", "GitHub Actions", "Splunk", "Claude Code"].map((s) => (
                  <span className="s-chip" key={s}>{s}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* EDUCATION + ACHIEVEMENTS */}
        <section id="more" style={{ paddingTop: 80 }}>
          <div className="two">
            <Reveal className="panel">
              <h3>
                <span className="mono">//</span> Education
              </h3>
              <div className="edu-item">
                <div className="deg">
                  Integrated M.Sc — Mathematics &amp; Computing
                </div>
                <div className="sch">Birla Institute of Technology, Mesra</div>
                <div className="meta">Dec 2021 — Jun 2026 · CGPA 7.8 · Ranchi</div>
              </div>
              <div className="taglist" style={{ marginTop: 18 }}>
                <span className="tag">DSA</span>
                <span className="tag">Operating Systems</span>
                <span className="tag">DBMS</span>
                <span className="tag">Computer Networking</span>
                <span className="tag">Design Patterns</span>
                <span className="tag">OOP</span>
              </div>
            </Reveal>
            <Reveal className="panel">
              <h3>
                <span className="mono">//</span> Achievements
              </h3>
              <ul className="ach-list">
                <li>
                  <span className="ico">
                    <GitHub width={18} height={18} />
                  </span>
                  <span>
                    Member of the <b>FOSSASIA</b> GitHub organization, through
                    CodeHeat.
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <Brain width={18} height={18} />
                  </span>
                  <span>
                    <b>LLM evaluation</b> for Outlier and Snorkel AI: rated
                    LLM-written code and multi-step agent runs against rubrics.
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <Trophy width={18} height={18} />
                  </span>
                  <span>
                    Ranked <b>Top 50</b> at Unstop Talent Park for engineering a
                    personalized job-recommendation platform.
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <Star width={18} height={18} />
                  </span>
                  <span>
                    Completed the <b>Machine Learning Specialization</b> training
                    at Tata Steel.
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <Terminal width={18} height={18} />
                  </span>
                  <span>
                    Certified in <b>Enterprise Claude Code</b> (ukg-ai-coach) &amp;
                    holder of the <b>Claude 101</b> badge.
                  </span>
                </li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <Reveal className="contact-card">
            <div className="eyebrow mono">06 — Contact</div>
            <h2>Let&apos;s build something.</h2>
            <p>
              I&apos;m open to backend and SDE roles, and always happy to talk
              about low-latency systems, agents, or anything technical. My inbox
              is open.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
                Say hello →
              </a>
              <EmailCopy email={EMAIL} />
            </div>
          </Reveal>
        </section>
      </main>

      <footer>
        <div className="container foot">
          <span className="mono">Designed &amp; built by Sourav Singh · 2026</span>
          <div className="fsoc">
            <a href={GH} target="_blank" rel="noopener" aria-label="GitHub">
              <GitHub width={18} height={18} />
            </a>
            <a href={LI} target="_blank" rel="noopener" aria-label="LinkedIn">
              <LinkedIn width={18} height={18} />
            </a>
            <a href={LC} target="_blank" rel="noopener" aria-label="LeetCode">
              <LeetCode width={18} height={18} />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Email">
              <Mail width={18} height={18} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

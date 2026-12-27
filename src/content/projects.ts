import { profile } from "./profile";

export type Step = { title: string; component: string; result: string; detail: string };
export type Project = {
  slug: string;
  title: string;
  category: "AI systems" | "Full-stack" | "Software";
  summary: string;
  stack: string[];
  repository: string;
  demo?: string;
  study?: {
    question: string;
    input: string;
    problem: string;
    contribution: string;
    steps: Step[];
    outcome: string;
    tradeoff: string;
    limitation: string;
    resource?: { label: string; href: string };
  };
};

export const projects: Project[] = [
  {
    slug: "agentlens",
    title: "AgentLens",
    category: "AI systems",
    summary: "Trace AI agent runs, detect anomalies, and investigate failures using recorded events.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "pgvector", "MCP"],
    repository: "AgentLens",
    demo: "https://agent-lens-kappa.vercel.app/",
    study: {
      question: "Where did the agent go wrong?",
      input: "A running agent’s tool calls, model interactions and errors.",
      problem:
        "An agent can finish a run with an error long after the decision that caused it. A failed tool call might trigger retries and leave the last exception looking like the cause. The investigation needs the sequence of events that led there.",
      contribution:
        "I built a Python SDK and an asynchronous ingestion service, reconstructed execution graphs from telemetry, and connected a live React dashboard to the event stream. I also built the anomaly rules and an investigator that checks its references against stored events.",
      steps: [
        {
          title: "Capture events",
          component: "Python SDK",
          result: "A batch of events with credentials redacted.",
          detail:
            "The Python SDK batches events from the agent, including model calls, tool calls, and errors. Credential redaction limits what reaches storage.",
        },
        {
          title: "Store and stream",
          component: "FastAPI, PostgreSQL, Redis",
          result: "A persisted trace and live updates for the dashboard.",
          detail:
            "FastAPI accepts event batches. PostgreSQL persists the trace, while Redis Pub/Sub and WebSockets carry updates to the dashboard. Direct database writes can continue when Redis is unavailable.",
        },
        {
          title: "Rebuild the trace",
          component: "Execution graph",
          result: "A timeline of calls linked to their parent events.",
          detail:
            "Parent and child event identifiers connect steps into an execution graph. Timing and call order make repeated work and missing completions visible.",
        },
        {
          title: "Detect anomalies",
          component: "Rule engine",
          result: "Flagged steps for an investigator to review.",
          detail:
            "Deterministic rules flag patterns such as repeated calls, exhausted retries, and incomplete tool lifecycles. They can surface suspicious behavior without a model request.",
        },
        {
          title: "Check the evidence",
          component: "LLM investigator",
          result: "An explanation with references checked against stored events.",
          detail:
            "The investigator proposes an explanation and cites events. The system checks those identifiers against persisted telemetry. Separately, pgvector retrieves similar historical incidents.",
        },
      ],
      outcome:
        "The dashboard brings event order, timing, and anomaly flags into one trace. An investigator can follow a cited event back to the recorded call and compare it with similar incidents. The Python SDK is available on PyPI.",
      tradeoff:
        "Streaming makes a running agent easier to inspect, but a transient connection should never be the only record of a failure. Separating live updates from durable storage lets an investigator revisit the trace later.",
      limitation:
        "Checking a reference confirms that the event exists in the trace. The model can still misinterpret it. Missing instrumentation also limits what the graph can explain.",
      resource: { label: "Python SDK on PyPI", href: "https://pypi.org/project/agentlensx/" },
    },
  },
  {
    slug: "chronicle",
    title: "Chronicle",
    category: "AI systems",
    summary: "Recover the reasoning behind code changes from commits, pull requests, and reviews.",
    stack: ["LangGraph", "FastAPI", "React", "Node.js", "MongoDB", "ChromaDB", "Vue"],
    repository: "Chronicle",
    demo: "https://chronicle-r4pj.vercel.app/",
    study: {
      question: "Why was this code written?",
      input: "A selected GitHub repository and the user's authorization.",
      problem:
        "A commit tells you what changed. The reasoning might be split across a review thread, a pull request, and a follow-up fix. A useful timeline has to reconnect those sources and make it possible to inspect them.",
      contribution:
        "I built the GitHub ingestion flow and a LangGraph pipeline for retrieving, extracting, and checking decisions. I connected progress updates to the React workspace and presented decisions in a Vue timeline.",
      steps: [
        {
          title: "Connect GitHub",
          component: "OAuth and Octokit",
          result: "Repository history scoped to the signed-in user.",
          detail:
            "GitHub OAuth establishes the user session. A Node.js service uses Octokit to collect commits, pull requests, and review comments within the selected repository.",
        },
        {
          title: "Index history",
          component: "MongoDB and ChromaDB",
          result: "Searchable records and embeddings.",
          detail:
            "MongoDB stores the imported records with user scoping. An embedding index in ChromaDB supports finding related discussions even when the wording changes.",
        },
        {
          title: "Retrieve context",
          component: "FastAPI and LangGraph",
          result: "Relevant code changes and discussions.",
          detail:
            "The FastAPI and LangGraph pipeline combines literal matches with semantic retrieval. Identifiers and concepts need different search strategies.",
        },
        {
          title: "Verify decisions",
          component: "Decision extraction",
          result: "Source references and flags for decisions that may be stale.",
          detail:
            "The pipeline extracts rationale, associates it with commit SHAs or pull requests, and compares historical decisions with the current code to flag possible staleness.",
        },
        {
          title: "Present the timeline",
          component: "Socket.IO, React and Vue",
          result: "A decision timeline with links back to the evidence.",
          detail:
            "Socket.IO streams progress to the workspace. The timeline lets a reader move from a summarized decision to the underlying repository evidence.",
        },
      ],
      outcome:
        "The timeline connects a decision to the commits and pull requests behind it. A reviewer can check the original discussion and see which decisions were flagged for review against the current code.",
      tradeoff:
        "Semantic search can find related discussions across different vocabulary. Literal search is still valuable for exact identifiers. Combining both adds indexing work and requires the two views of history to stay aligned.",
      limitation:
        "A discussion that happened outside the repository may never appear in the evidence. A reviewer still has to decide whether a flagged decision is obsolete.",
    },
  },
  {
    slug: "college-sphere",
    title: "College Sphere",
    category: "Full-stack",
    summary: "Manage events across colleges with scoped permissions and atomic seat reservations.",
    stack: ["React", "Node.js", "MongoDB", "Express", "JWT", "Groq"],
    repository: "CollegeSphere",
    demo: "https://college-sphere-three.vercel.app/",
    study: {
      question: "Who gets the last seat?",
      input: "A student’s request to register for an event.",
      problem:
        "When two students register at nearly the same time, both requests can observe the same free seat. A separate availability check and update can let both proceed. The platform also needs to keep administration scoped to the right college.",
      contribution:
        "I built role-based dashboards and registration APIs, implemented an atomic capacity check, and tested simultaneous registration requests. I also integrated a tool-calling assistant with permissions and confirmation for writes.",
      steps: [
        {
          title: "Identify the user",
          component: "Email and Google OAuth",
          result: "An authenticated user session.",
          detail:
            "Email verification and Google OAuth support sign-in. The API uses the authenticated session to establish the caller’s identity.",
        },
        {
          title: "Check access",
          component: "Express middleware",
          result: "Permission to proceed within the selected college, or an access denial.",
          detail:
            "Express middleware checks permissions and college scope before allowing an operation. Assistant tools also have role-specific permissions.",
        },
        {
          title: "Claim capacity",
          component: "MongoDB conditional update",
          result: "A seat claim only when the capacity check succeeds.",
          detail:
            "A conditional MongoDB update combines checking the remaining capacity with changing it. Requests that no longer meet the capacity condition cannot claim another seat.",
        },
        {
          title: "Finish registration",
          component: "Registration API",
          result: "A recorded booking or a rollback of the failed attempt.",
          detail:
            "The booking flow records the registration and includes rollback handling for failed work. The UI can present the resulting booking state.",
        },
      ],
      outcome:
        "The registration API now checks and changes capacity in one database operation. I tested competing registration requests against the same limited set of seats. The assistant also requires confirmation before it performs a write.",
      tradeoff:
        "Checking an available-seat count in the interface is helpful for students, but the database has to decide whether the booking succeeds. Concurrent requests can change capacity between viewing an event and submitting a registration.",
      limitation:
        "An atomic seat update addresses the race on capacity. Separate registration writes and rollback paths still need failure testing, especially when a client retries a request.",
    },
  },
  {
    slug: "nulaware",
    title: "NulAware AI",
    category: "AI systems",
    repository: "Nulaware-NL-Profiling",
    summary:
      "Profile CSV datasets, search column metadata, and generate reports through a conversational interface.",
    stack: ["Streamlit", "LangGraph", "ChromaDB", "Plotly"],
  },
  {
    slug: "support-agent",
    title: "Customer support agent",
    category: "AI systems",
    repository: "hiver-support-agent",
    summary:
      "Explore how a support agent can retrieve past resolutions and escalate sensitive requests for human review.",
    stack: ["LangGraph", "ChromaDB", "ONNX Runtime"],
  },
  {
    slug: "rag-assistant",
    title: "RAG support assistant",
    category: "AI systems",
    repository: "rag-customer-support-assistant",
    summary:
      "Route support questions, retrieve documentation, and grade relevance before generating a response.",
    stack: ["LangChain", "Gemini", "Streamlit"],
  },
  {
    slug: "form-assistant",
    title: "AI form-filling assistant",
    category: "AI systems",
    repository: "ai-form-filling-assistant",
    summary:
      "A document-to-form workflow for a Chrome extension. My contribution was the OCR text-extraction module.",
    stack: ["Python", "Tesseract", "FastAPI"],
  },
  {
    slug: "snaplink",
    title: "SnapLink",
    category: "Full-stack",
    repository: "snaplink-platform",
    demo: "https://snaplink-platform.vercel.app/",
    summary: "Shorten URLs with custom aliases, QR codes, cached redirects, and click analytics.",
    stack: ["Node.js", "MongoDB", "Redis", "React"],
  },
  {
    slug: "gesture-cursor",
    title: "Hand gesture mouse control",
    category: "Software",
    repository: "vision-cursor-control",
    summary:
      "Translate webcam hand landmarks into pointer movement, clicks, and scrolling with smoothing and gesture debouncing.",
    stack: ["Python", "MediaPipe", "OpenCV"],
  },
  {
    slug: "parking-system",
    title: "Parking lot simulator",
    category: "Software",
    repository: "Parking-Console",
    summary:
      "Model vehicle entry, slot allocation, waiting queues, and billing in a Java console application.",
    stack: ["Java", "Collections"],
  },
];

export const featured = projects.filter((p): p is Project & { study: NonNullable<Project["study"]> } =>
  Boolean(p.study),
);
export const repositoryUrl = (project: Project) => profile.github + "/" + project.repository;

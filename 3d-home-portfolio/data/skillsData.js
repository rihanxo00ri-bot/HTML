export const SKILLS_DATA = {
  python: {
    id: 'python',
    name: 'Python',
    category: 'CORE RUNTIME • DESK NOTEBOOK',
    summary: 'Primary language for AI orchestration, async pipelines, typed data schemas, and backend tooling.',
    highlights: [
      'Asyncio & concurrent task pipelines for LLM calls and retrieval',
      'Pydantic v2 structured outputs & clean type annotations',
      'FastAPI / CLI tooling for agentic workflows'
    ],
    searchQuery: 'Python asyncio Pydantic LLM engineering'
  },
  langgraph: {
    id: 'langgraph',
    name: 'LangGraph',
    category: 'AGENT ORCHESTRATION • BOOKSHELF MODULE',
    summary: 'Stateful, cyclic graph workflows for multi-step agents, human-in-the-loop approvals, and branching logic.',
    highlights: [
      'StateGraph nodes, conditional edges, and checkpoint persistence',
      'Tool calling loops with retries and error recovery',
      'Multi-agent handoffs and streaming execution'
    ],
    searchQuery: 'LangGraph stateful agent workflow Python'
  },
  rag: {
    id: 'rag',
    name: 'RAG (Retrieval-Augmented Generation)',
    category: 'KNOWLEDGE GROUNDING • BEDROOM ARCHIVE',
    summary: 'Grounds responses in verifiable documents using semantic chunking, embeddings, hybrid search, and reranking.',
    highlights: [
      'Document chunking, metadata filtering & vector indexing',
      'Hybrid dense + sparse retrieval with cross-encoder reranking',
      'Citation-backed answers to reduce hallucinations'
    ],
    searchQuery: 'Retrieval Augmented Generation RAG hybrid search reranking'
  },
  langsmith: {
    id: 'langsmith',
    name: 'LangSmith',
    category: 'OBSERVABILITY & EVALS • WINDOW PRISM',
    summary: 'End-to-end trace inspection, latency/token debugging, prompt versioning, and automated dataset evaluations.',
    highlights: [
      'Nested run traces across chains, retrievers, and tool calls',
      'Offline & online evaluators for accuracy and groundedness',
      'Prompt playground comparison and regression tracking'
    ],
    searchQuery: 'LangSmith tracing evaluation LLM observability'
  }
};

export type Project = {
  title: string
  category: string
  description: string
  stack: string[]
  art: 'evidence' | 'agent' | 'drone' | 'rag' | 'meeting' | 'box' | 'testing'
  status?: string
  github?: string
  demo?: string
}

// Add real repository and demo URLs when available.
export const projects: Project[] = [
  { title: 'Source-Evidence Verification', category: 'AI / NLP', description: 'A pipeline that checks generated statements against source documents using vector similarity and refined matching rules.', stack: ['Python', 'RAG', 'FAISS', 'NLP'], art: 'evidence' },
  { title: 'Multi-File AI Agent', category: 'AI Agents', description: 'A modular, multi-step agent workflow that builds context, plans, executes and reflects across files.', stack: ['Python', 'ReAct', 'Anthropic SDK'], art: 'agent', github: 'https://github.com/naghulpranavsm-cmyk/MULTI-FILE-AI-AGENT' },
  { title: 'GeoSentinel', category: 'Simulation', description: 'A collaborative obstacle-aware navigation simulation using live sensor data, mapping and A* path planning.', stack: ['Python', 'Pygame', 'Arduino'], art: 'drone', github: 'https://github.com/naghulpranavsm-cmyk/RL-PROJECT' },
  { title: 'RAG AI Assistant', category: 'AI / Retrieval', description: 'A document-grounded assistant that retrieves relevant context to answer natural-language questions with source references.', stack: ['Python', 'RAG', 'Git'], art: 'rag', github: 'https://github.com/naghulpranavsm-cmyk/RAG_AI_ASSISTANT' },
  { title: 'API Testing & QA Automation', category: 'Software Engineering', description: 'An automated API test suite with regression checks, documented test evidence and a small load-testing workflow.', stack: ['Python', 'pytest', 'Locust'], art: 'testing', github: 'https://github.com/naghulpranavsm-cmyk/API-Testing-QA-Automation' },
  { title: 'SecureBox', category: 'Desktop Utility', description: 'An offline-first password manager concept.', stack: ['Desktop', 'Offline-first'], art: 'box', status: 'Concept' },
]

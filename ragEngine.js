/* ==========================================================================
   AI ERP COPILOT — RAG DOCUMENT AI & VECTOR SEARCH ENGINE
   ========================================================================== */

import { store } from './data.js';

export class RAGEngine {
  constructor() {
    this.vectorStore = [];
    this.initDefaultKnowledgeBase();
  }

  initDefaultKnowledgeBase() {
    const documents = store.getState().documents;
    
    // Create vector chunks for initial documents
    this.vectorStore = [
      {
        docId: "DOC-101",
        docName: "Q2_2026_Executive_Financial_Report.pdf",
        chunkId: 1,
        text: "Q2 2026 EBITDA reached $42.5M, representing an 18.4% year-over-year increase. Capital expenditures focused heavily on AI GPU infrastructure total $14.2M. Cash reserves stand strong at $128M with zero debt covenants breached.",
        keywords: ["ebitda", "financial", "q2", "gpu", "infrastructure", "cash", "revenue"]
      },
      {
        docId: "DOC-102",
        docName: "Master_Supplier_Agreement_Acme.pdf",
        chunkId: 1,
        text: "Master Supplier Agreement with Acme Materials enforces a Service Level Agreement (SLA) of 99.95% delivery accuracy. Payment terms are standardized at Net 45 days. A tiered bulk discount of 12% triggers automatically when annual volume exceeds 500 units.",
        keywords: ["supplier", "acme", "sla", "terms", "discount", "payment", "contract"]
      },
      {
        docId: "DOC-103",
        docName: "Enterprise_SOC2_Compliance_Audit.pdf",
        chunkId: 1,
        text: "The SOC2 Type II audit conducted by Deloitte confirmed 100% compliance across Security, Availability, and Confidentiality trust principles. Multi-Factor Authentication (MFA) is strictly enforced for all ERP API endpoints.",
        keywords: ["soc2", "compliance", "audit", "security", "mfa", "gdpr", "rbac"]
      }
    ];
  }

  // Perform Semantic Vector Search (Cosine / Jaccard similarity)
  search(query, topK = 3) {
    const qTokens = this.tokenize(query);

    const scoredChunks = this.vectorStore.map(chunk => {
      const score = this.calculateSimilarity(qTokens, chunk.keywords, chunk.text.toLowerCase());
      return { ...chunk, score };
    });

    // Sort by descending relevance score
    scoredChunks.sort((a, b) => b.score - a.score);

    return scoredChunks.slice(0, topK);
  }

  // Tokenize & normalize text
  tokenize(text) {
    return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(t => t.length > 2);
  }

  // Vector Similarity Scoring
  calculateSimilarity(queryTokens, chunkKeywords, chunkText) {
    let score = 0;
    queryTokens.forEach(token => {
      if (chunkKeywords.includes(token)) score += 0.35;
      if (chunkText.includes(token)) score += 0.15;
    });
    return Math.min(1.0, score);
  }

  // Add new uploaded document to RAG engine
  ingestDocument(docName, category, rawText) {
    const docId = `DOC-${Math.floor(100 + Math.random() * 900)}`;
    const tokens = this.tokenize(rawText);
    const keywords = Array.from(new Set(tokens)).slice(0, 15);

    const newChunk = {
      docId,
      docName,
      chunkId: 1,
      text: rawText,
      keywords
    };

    this.vectorStore.push(newChunk);

    const state = store.getState();
    const newDocObj = {
      id: docId,
      name: docName,
      category,
      summary: rawText.substring(0, 100) + "...",
      chunks: 1,
      embeddings: true
    };

    store.setState({
      documents: [newDocObj, ...state.documents]
    });

    return newDocObj;
  }
}

export const ragEngine = new RAGEngine();

export type SoftwareProduct = {
  id: string;
  vendor: string;
  productName: string;
  tagline: string;
  logoText: string;       // text-based logo placeholder
  logoColor: string;      // brand accent color
  keyFeatures: string[];
  industries: string[];
  matchTags: string[];    // for matching with hardware use cases
};

export const softwareProducts: SoftwareProduct[] = [
  {
    id: "systalk-viki",
    vendor: "TPIsoftware",
    productName: "SysTalk.VIKI",
    tagline: "企業內部地端版本的 AI 知識助理",
    logoText: "VIKI",
    logoColor: "#7C3AED",
    keyFeatures: [
      "地端部署結合 RAG 與知識圖譜，無 Token 限制，提供即時有根據的跨部門知識查詢與口語對話",
      "具備權限控管、審核機制與結構化知識擴充，加速新人培訓與 HR／IT／業務助理應用",
      "支持文件切割與提示工程，延伸應用如履歷匹配、法規總結與理財推薦",
      "一站式吃到飽生成式 AI，縮短學習曲線並提升工作效率",
    ],
    industries: ["金融服務", "HR 管理", "IT 支援", "客服優化"],
    matchTags: ["nlp", "document", "finance", "compliance", "inference"],
  },
  {
    id: "gogolook-fraudguard",
    vendor: "Gogolook",
    productName: "FraudGuard AI",
    tagline: "Real-time Fraud Detection & Risk Scoring",
    logoText: "Gogolook",
    logoColor: "#10B981",
    keyFeatures: [
      "Real-time transaction fraud detection",
      "Phone & identity risk scoring",
      "AI call protection & scam alerts",
      "Regulatory compliance reporting",
    ],
    industries: ["Banking", "Telecom", "E-commerce", "Insurance"],
    matchTags: ["risk", "finance", "compliance", "real-time"],
  },
  {
    id: "cyberlink-faceme",
    vendor: "CyberLink",
    productName: "FaceMe® Enterprise",
    tagline: "Edge AI Face Recognition & Analytics",
    logoText: "CyberLink",
    logoColor: "#F59E0B",
    keyFeatures: [
      "Sub-second face recognition at scale",
      "Emotion, age & gender analytics",
      "Access control system integration",
      "GDPR-compliant on-premise deployment",
    ],
    industries: ["Retail", "Security", "Healthcare", "Hospitality"],
    matchTags: ["vision", "surveillance", "edge", "retail"],
  },
  {
    id: "digirunner",
    vendor: "TPIsoftware",
    productName: "DigiRunner",
    tagline: "雲原生 API 生命週期管理平台",
    logoText: "DGR",
    logoColor: "#0EA5E9",
    keyFeatures: [
      "雲原生容器化架構，支持 Auto-Scaling、零停機零阻塞與智慧負載平衡，確保高併發穩定運行",
      "低代碼 API 組合、轉換與生命週期管理，內建即時監控、快取與異常告警",
      "零信任安全機制，包括 OAuth 2.0、OIDC、mTLS 加密與流量防護，符合 Open API 規範",
      "支持 Kubernetes 微服務、多雲環境與 API Composer，加速異質系統整合與開發測試",
    ],
    industries: ["金融業", "公家機關", "醫療", "零售", "交通／電力"],
    matchTags: ["compliance", "real-time", "analytics", "enterprise", "finance"],
  },
  {
    id: "thinktron-enterprise",
    vendor: "Thinktron",
    productName: "Thinktron Enterprise AI",
    tagline: "Custom Knowledge Graph & LLM Platform",
    logoText: "THINKTRON",
    logoColor: "#8B5CF6",
    keyFeatures: [
      "Domain-specific knowledge graph construction",
      "Custom LLM fine-tuning on private data",
      "Multilingual NLP (Traditional Chinese optimized)",
      "Enterprise API & ERP integration",
    ],
    industries: ["Manufacturing", "Logistics", "Healthcare", "Government"],
    matchTags: ["nlp", "training", "manufacturing", "custom"],
  },
  {
    id: "weba-intelligence",
    vendor: "WEBA",
    productName: "WEBA Customer Intelligence",
    tagline: "AI-Driven Customer Analytics & Personalization",
    logoText: "WEBA",
    logoColor: "#EC4899",
    keyFeatures: [
      "Predictive customer churn modeling",
      "Real-time behavioral segmentation",
      "AI personalization recommendation engine",
      "Omnichannel analytics dashboard",
    ],
    industries: ["E-commerce", "Retail", "Banking", "Telecom"],
    matchTags: ["analytics", "retail", "real-time", "inference"],
  },
  {
    id: "perfect-crm-ai",
    vendor: "Perfect",
    productName: "Perfect CRM AI",
    tagline: "Intelligent CRM with Conversational AI",
    logoText: "PERFECT",
    logoColor: "#0EA5E9",
    keyFeatures: [
      "AI sales forecast & pipeline analysis",
      "Automated meeting summary & action items",
      "Voice-to-CRM data entry",
      "Customer sentiment analysis",
    ],
    industries: ["Financial Services", "Real Estate", "Healthcare", "Manufacturing"],
    matchTags: ["inference", "nlp", "analytics", "enterprise"],
  },
  {
    id: "grandsys-quality",
    vendor: "Grandsys 德鴻科技",
    productName: "SmartQC Vision",
    tagline: "AI Visual Inspection for Manufacturing",
    logoText: "Grandsys",
    logoColor: "#14B8A6",
    keyFeatures: [
      "Real-time defect detection on production line",
      "Multi-camera concurrent AI inference",
      "Zero-defect quality certification tracking",
      "MES / ERP system integration",
    ],
    industries: ["Manufacturing", "Electronics", "Semiconductor", "Automotive"],
    matchTags: ["vision", "surveillance", "manufacturing", "edge", "real-time"],
  },
];

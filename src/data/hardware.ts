export type HardwareSpec = {
  icon: "gpu" | "ram" | "bolt" | "network" | "storage";
  main: string;
  sub: string;
};

export type HardwareProduct = {
  slug: string;
  category: string;
  categoryType: string;
  name: string;
  brand: string;
  specs: HardwareSpec[];
  fullSpecs: { label: string; value: string }[];
  bestFor: string[];
  extraCount: number;
  price: string;
  description: string;
  matchTags: string[];  // matched to software.matchTags
  optionalSoftwareIds: string[];
  datasheetUrl?: string;
  cardImage?: string;
  galleryImages?: string[];
};

export const hardwareProducts: HardwareProduct[] = [
  {
    slug: "gigabyte-w773-80",
    category: "AI Workstation",
    categoryType: "workstation",
    name: "Workstation",
    brand: "GIGABYTE",
    description:
      "A professional AI workstation powered by <strong>2x NVIDIA Pro6000 Blackwell Max-Q (96GB each)</strong> and Phison's <strong>aiDAPTIVCache</strong> technology. Designed for AI engineers and data scientists who need workstation-class GPU power with a compact form factor.",
    specs: [
      { icon: "bolt", main: "W773-80", sub: "Model" },
      { icon: "bolt", main: "1x Intel 60 Core", sub: "Processor (CPU)" },
      { icon: "ram", main: "8 x DDR5 5600 64GB", sub: "Memory" },
      { icon: "gpu", main: "2 x NVIDIA Pro6000 Blackwell Max-Q (96GB)", sub: "GPU" },
      { icon: "storage", main: "2 x AI100E 2TB", sub: "aiDAPTIVCache" },
      { icon: "storage", main: "2 x 960GB (Raid 1) + 1 x 7680GB", sub: "OS Drive" },
      { icon: "network", main: "Ubuntu 24.04", sub: "OS Version" },
      { icon: "bolt", main: "3Y_5*8*NBD", sub: "SLA Tier" },
    ],
    fullSpecs: [
      { label: "Server Type", value: "Workstation" },
      { label: "Vendor", value: "GIGABYTE" },
      { label: "Model", value: "W773-80" },
      { label: "Processor (CPU)", value: "1x Intel 60 Core" },
      { label: "Memory", value: "8 x DDR5 5600 64GB" },
      { label: "GPU", value: "2 x NVIDIA Pro6000 Blackwell Max-Q (96GB)" },
      { label: "aiDAPTIVCache", value: "2 x AI100E 2TB" },
      { label: "OS Drive", value: "2 x 960GB (Raid 1) + 1 x 7680GB" },
      { label: "OS Version", value: "Ubuntu 24.04" },
      { label: "SLA Tier", value: "3Y_5*8*NBD" },
    ],
    bestFor: ["AI Platform", "Visual Effects Computing", "High-Performance Computing", "Private / Hybrid Cloud", "AI Training Server", "AI Inference Server"],
    extraCount: 0,
    price: "Enterprise Quote",
    matchTags: ["training", "nlp", "custom", "document", "analytics"],
    optionalSoftwareIds: [
      "weba-intelligence",
      "kdan-dottedsign",
      "kdan-lynxpdf",
      "kdan-compdf",
      "kdan-compdf-ai",
      "gogolook-watchmen",
    ],
    datasheetUrl: "/datasheets/w773-w80.pdf",
    cardImage: "/images/hardware/workstation/Workstation_01.png",
    galleryImages: [
      "/images/hardware/workstation/Workstation_01.png",
      "/images/hardware/workstation/Workstation_02.png",
      "/images/hardware/workstation/Workstation_03.png",
      "/images/hardware/workstation/Workstation_04.png",
      "/images/hardware/workstation/Workstation_05.png",
    ],
  },
  {
    slug: "gigacomputing-g494-4x-pro6000",
    category: "High-Performance AI Server",
    categoryType: "server",
    name: "4U Server (4x GPU)",
    brand: "Gigacomputing",
    description:
      "A high-performance 4U AI server equipped with <strong>4x NVIDIA Pro6000 Blackwell (96GB each)</strong> and dual Intel Xeon 6730P processors. Built for enterprise AI inference workloads and <strong>multi-model concurrent deployment</strong>.",
    specs: [
      { icon: "bolt", main: "G494-SB4-AAP2", sub: "Model" },
      { icon: "bolt", main: "2 x Intel Xeon 6730P 32Core", sub: "Processor (CPU)" },
      { icon: "ram", main: "8 x DDR5 5600 64GB", sub: "Memory" },
      { icon: "gpu", main: "4 x NVIDIA Pro6000 Blackwell (96GB)", sub: "GPU" },
      { icon: "storage", main: "2 x AI100E 2TB", sub: "aiDAPTIVCache" },
      { icon: "storage", main: "2 x 960GB (Raid 1) + 1 x 7680GB", sub: "OS Drive" },
      { icon: "network", main: "Ubuntu 24.04", sub: "OS Version" },
      { icon: "bolt", main: "3Y_5*8*NBD", sub: "SLA Tier" },
    ],
    fullSpecs: [
      { label: "Server Type", value: "4U Server" },
      { label: "Vendor", value: "Gigacomputing" },
      { label: "Model", value: "G494-SB4-AAP2" },
      { label: "Processor (CPU)", value: "2 x Intel Xeon 6730P 32Core" },
      { label: "Memory", value: "8 x DDR5 5600 64GB" },
      { label: "GPU", value: "4 x NVIDIA Pro6000 Blackwell (96GB)" },
      { label: "aiDAPTIVCache", value: "2 x AI100E 2TB" },
      { label: "OS Drive", value: "2 x 960GB (Raid 1) + 1 x 7680GB" },
      { label: "OS Version", value: "Ubuntu 24.04" },
      { label: "SLA Tier", value: "3Y_5*8*NBD" },
    ],
    bestFor: ["AI Platform", "Visual Effects Computing", "High-Performance Computing", "AI Training Server", "AI Inference Server"],
    extraCount: 0,
    price: "Enterprise Quote",
    matchTags: ["inference", "nlp", "vision", "finance", "analytics"],
    optionalSoftwareIds: [
      "weba-intelligence",
      "kdan-dottedsign",
      "kdan-compdf",
      "kdan-compdf-ai",
      "gogolook-watchmen",
      "taiwan-numerical-fortvax",
      "thinktron-remote-sensing",
    ],
    datasheetUrl: "https://www.gigabyte.com/tw/Enterprise/GPU-Server/G494-SB4-AAP2",
    cardImage: "/images/hardware/4u-server/G494-SB4-AAP2_01.png",
    galleryImages: [
      "/images/hardware/4u-server/G494-SB4-AAP2_01.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_02.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_03.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_04.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_05.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_06.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_07.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_08.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_09.png",
    ],
  },
  {
    slug: "gigacomputing-g494-8x-pro6000",
    category: "High-Performance AI Server",
    categoryType: "server",
    name: "4U Server (8x GPU)",
    brand: "Gigacomputing",
    description:
      "The flagship 4U AI server with <strong>8x NVIDIA Pro6000 Blackwell (96GB each)</strong> for maximum compute density. Powered by dual Intel Xeon 6730P and Phison's <strong>aiDAPTIVCache</strong>, it handles the most demanding <strong>large-scale AI training and inference</strong> workloads.",
    specs: [
      { icon: "bolt", main: "G494-SB4-AAP2", sub: "Model" },
      { icon: "bolt", main: "2 x Intel Xeon 6730P 32Core", sub: "Processor (CPU)" },
      { icon: "ram", main: "8 x DDR5 5600 64GB", sub: "Memory" },
      { icon: "gpu", main: "8 x NVIDIA Pro6000 Blackwell (96GB)", sub: "GPU" },
      { icon: "storage", main: "2 x AI100E 2TB", sub: "aiDAPTIVCache" },
      { icon: "storage", main: "2 x 960GB (Raid 1) + 1 x 7680GB", sub: "OS Drive" },
      { icon: "network", main: "Ubuntu 24.04", sub: "OS Version" },
      { icon: "bolt", main: "3Y_5*8*NBD", sub: "SLA Tier" },
    ],
    fullSpecs: [
      { label: "Server Type", value: "4U Server" },
      { label: "Vendor", value: "Gigacomputing" },
      { label: "Model", value: "G494-SB4-AAP2" },
      { label: "Processor (CPU)", value: "2 x Intel Xeon 6730P 32Core" },
      { label: "Memory", value: "8 x DDR5 5600 64GB" },
      { label: "GPU", value: "8 x NVIDIA Pro6000 Blackwell (96GB)" },
      { label: "aiDAPTIVCache", value: "2 x AI100E 2TB" },
      { label: "OS Drive", value: "2 x 960GB (Raid 1) + 1 x 7680GB" },
      { label: "OS Version", value: "Ubuntu 24.04" },
      { label: "SLA Tier", value: "3Y_5*8*NBD" },
    ],
    bestFor: ["AI Platform", "Visual Effects Computing", "High-Performance Computing", "AI Training Server", "AI Inference Server"],
    extraCount: 0,
    price: "Enterprise Quote",
    matchTags: ["training", "nlp", "vision", "finance", "compliance", "custom"],
    optionalSoftwareIds: [
      "weba-intelligence",
      "kdan-dottedsign",
      "kdan-compdf",
      "kdan-compdf-ai",
      "gogolook-watchmen",
      "taiwan-numerical-fortvax",
      "thinktron-remote-sensing",
    ],
    datasheetUrl: "https://www.gigabyte.com/tw/Enterprise/GPU-Server/G494-SB4-AAP2",
    cardImage: "/images/hardware/4u-server/G494-SB4-AAP2_01.png",
    galleryImages: [
      "/images/hardware/4u-server/G494-SB4-AAP2_01.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_02.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_03.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_04.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_05.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_06.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_07.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_08.png",
      "/images/hardware/4u-server/G494-SB4-AAP2_09.png",
    ],
  },
];

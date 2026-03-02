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
};

export const hardwareProducts: HardwareProduct[] = [
  {
    slug: "aidaptiv-server-8x-a6000",
    category: "High-Performance AI Server",
    categoryType: "server",
    name: "aiDAPTIV Server 8x A6000",
    brand: "MSI",
    description:
      "The ultimate AI training and inference powerhouse. Powered by <strong>Phison's aiDAPTIV Flash-as-Memory</strong> technology, this 8-GPU server delivers unmatched performance for <strong>large language model training</strong> and multi-model concurrent inference.",
    specs: [
      { icon: "gpu", main: "8x NVIDIA A6000", sub: "384GB Total VRAM" },
      { icon: "ram", main: "Up to 2TB DDR4 RAM", sub: "Up to 30TB NVMe SSD" },
      { icon: "bolt", main: "1.2 PFLOPS (FP16)", sub: "AI Performance" },
    ],
    fullSpecs: [
      { label: "GPU", value: "8x NVIDIA RTX A6000 (48GB each)" },
      { label: "Total VRAM", value: "384GB GDDR6" },
      { label: "CPU", value: "Dual Intel Xeon Platinum 8380" },
      { label: "System RAM", value: "Up to 2TB DDR4-3200 ECC" },
      { label: "Storage", value: "Up to 30TB NVMe SSD (aiDAPTIV)" },
      { label: "AI Performance", value: "1.2 PFLOPS (FP16)" },
      { label: "Network", value: "Dual 100GbE + Optional InfiniBand" },
      { label: "Power", value: "3000W (Redundant PSU)" },
      { label: "Form Factor", value: "4U Rackmount" },
      { label: "OS Support", value: "Ubuntu 22.04, RHEL 9, Windows Server 2022" },
    ],
    bestFor: ["Large Language Model Training", "Computer Vision at Scale", "Multi-Model AI Inference"],
    extraCount: 3,
    price: "Enterprise Quote",
    matchTags: ["training", "nlp", "vision", "finance", "compliance", "custom"],
  },
  {
    slug: "aidaptiv-server-4x-a6000",
    category: "Professional AI Server",
    categoryType: "server",
    name: "aiDAPTIV Server 4x A6000",
    brand: "MSI",
    description:
      "The professional-grade AI server for mid-to-large enterprise deployments. Balanced between training capability and inference throughput, ideal for teams deploying <strong>multiple AI applications simultaneously</strong>.",
    specs: [
      { icon: "gpu", main: "4x NVIDIA A6000", sub: "192GB Total VRAM" },
      { icon: "ram", main: "Up to 1TB DDR4 RAM", sub: "Up to 15TB NVMe SSD" },
      { icon: "bolt", main: "600 TFLOPS (FP16)", sub: "AI Performance" },
    ],
    fullSpecs: [
      { label: "GPU", value: "4x NVIDIA RTX A6000 (48GB each)" },
      { label: "Total VRAM", value: "192GB GDDR6" },
      { label: "CPU", value: "Dual Intel Xeon Gold 6338" },
      { label: "System RAM", value: "Up to 1TB DDR4-3200 ECC" },
      { label: "Storage", value: "Up to 15TB NVMe SSD (aiDAPTIV)" },
      { label: "AI Performance", value: "600 TFLOPS (FP16)" },
      { label: "Network", value: "Dual 25GbE" },
      { label: "Power", value: "2000W (Redundant PSU)" },
      { label: "Form Factor", value: "2U Rackmount" },
      { label: "OS Support", value: "Ubuntu 22.04, RHEL 9, Windows Server 2022" },
    ],
    bestFor: ["Medium-Scale Model Training", "Real-time Video Analytics", "Natural Language Processing"],
    extraCount: 3,
    price: "Enterprise Quote",
    matchTags: ["nlp", "vision", "finance", "analytics", "document", "inference"],
  },
  {
    slug: "edge-ai-appliance-pro",
    category: "Edge Computing",
    categoryType: "edge",
    name: "Edge AI Appliance Pro",
    brand: "AISO Alliance",
    description:
      "Purpose-built for on-premise edge AI deployments requiring real-time inference without cloud dependency. Compact, power-efficient, and certified for harsh industrial environments.",
    specs: [
      { icon: "gpu", main: "2x NVIDIA A2", sub: "32GB Total VRAM" },
      { icon: "ram", main: "128GB DDR4 RAM", sub: "4TB NVMe SSD" },
      { icon: "bolt", main: "36 TFLOPS (FP16)", sub: "AI Performance" },
    ],
    fullSpecs: [
      { label: "GPU", value: "2x NVIDIA A2 (16GB each)" },
      { label: "Total VRAM", value: "32GB GDDR6" },
      { label: "CPU", value: "Intel Xeon E-2388G" },
      { label: "System RAM", value: "128GB DDR4 ECC" },
      { label: "Storage", value: "4TB NVMe SSD" },
      { label: "AI Performance", value: "36 TFLOPS (FP16)" },
      { label: "Network", value: "4x 10GbE + 2x USB-C" },
      { label: "Power", value: "350W (80PLUS Platinum)" },
      { label: "Form Factor", value: "1U Short-depth / Desktop" },
      { label: "Operating Temp", value: "0°C ~ 55°C" },
    ],
    bestFor: ["Real-time Surveillance", "Retail Analytics", "Manufacturing Quality Control"],
    extraCount: 3,
    price: "$25,000 - $35,000",
    matchTags: ["surveillance", "edge", "real-time", "retail", "manufacturing", "vision"],
  },
  {
    slug: "aidaptiv-workstation-pro",
    category: "AI Workstation",
    categoryType: "workstation",
    name: "aiDAPTIV Workstation Pro",
    brand: "AISO Alliance",
    description:
      "The developer's AI workstation with Phison aiDAPTIV Flash-as-Memory. Designed for data scientists and AI engineers who need to iterate fast — train, fine-tune, and deploy models without waiting in the cloud queue.",
    specs: [
      { icon: "gpu", main: "1x NVIDIA RTX 6000", sub: "48GB VRAM" },
      { icon: "ram", main: "256GB DDR5 RAM", sub: "8TB NVMe SSD" },
      { icon: "bolt", main: "91.1 TFLOPS (FP16)", sub: "AI Performance" },
    ],
    fullSpecs: [
      { label: "GPU", value: "1x NVIDIA RTX 6000 Ada (48GB)" },
      { label: "Total VRAM", value: "48GB GDDR6" },
      { label: "CPU", value: "Intel Core i9-14900K" },
      { label: "System RAM", value: "256GB DDR5-4800 ECC" },
      { label: "Storage", value: "8TB NVMe SSD (aiDAPTIV)" },
      { label: "AI Performance", value: "91.1 TFLOPS (FP16)" },
      { label: "Network", value: "2.5GbE + Wi-Fi 6E" },
      { label: "Power", value: "1000W (80PLUS Platinum)" },
      { label: "Form Factor", value: "Tower Workstation" },
      { label: "OS Support", value: "Ubuntu 22.04, Windows 11 Pro" },
    ],
    bestFor: ["Model Fine-Tuning", "Developer Workloads", "Prototyping & Testing"],
    extraCount: 2,
    price: "$12,000 - $18,000",
    matchTags: ["nlp", "custom", "training", "document", "analytics"],
  },
  {
    slug: "aidaptiv-server-2x-h100",
    category: "High-Performance AI Server",
    categoryType: "server",
    name: "aiDAPTIV Server 2x H100",
    brand: "Supermicro",
    description:
      "The pinnacle of enterprise AI computation. Equipped with NVIDIA H100 Tensor Core GPUs and Phison aiDAPTIV technology, this server handles the most demanding LLM fine-tuning and scientific simulation workloads.",
    specs: [
      { icon: "gpu", main: "2x NVIDIA H100", sub: "160GB Total VRAM" },
      { icon: "ram", main: "Up to 1TB DDR5 RAM", sub: "Up to 20TB NVMe SSD" },
      { icon: "bolt", main: "1.98 PFLOPS (FP16)", sub: "AI Performance" },
    ],
    fullSpecs: [
      { label: "GPU", value: "2x NVIDIA H100 SXM5 (80GB each)" },
      { label: "Total VRAM", value: "160GB HBM3" },
      { label: "CPU", value: "Dual AMD EPYC 9654" },
      { label: "System RAM", value: "Up to 1TB DDR5-4800 ECC" },
      { label: "Storage", value: "Up to 20TB NVMe SSD (aiDAPTIV)" },
      { label: "AI Performance", value: "1.98 PFLOPS (FP16)" },
      { label: "Network", value: "NDR InfiniBand 400Gb/s" },
      { label: "Power", value: "4000W (Redundant PSU)" },
      { label: "Form Factor", value: "4U Rackmount" },
      { label: "OS Support", value: "Ubuntu 22.04, RHEL 9" },
    ],
    bestFor: ["LLM Fine-Tuning", "Scientific Simulation", "High-Throughput Inference"],
    extraCount: 4,
    price: "Enterprise Quote",
    matchTags: ["training", "nlp", "finance", "compliance", "custom", "vision"],
  },
  {
    slug: "edge-ai-nano-station",
    category: "Edge Computing",
    categoryType: "edge",
    name: "Edge AI Nano Station",
    brand: "AISO Alliance",
    description:
      "Ultra-compact edge AI device powered by NVIDIA Jetson Orin. Deploy AI inference at the sensor level — ideal for IoT, smart factory, and on-device NLP applications with zero cloud dependency.",
    specs: [
      { icon: "gpu", main: "1x NVIDIA Jetson Orin", sub: "16GB Unified Memory" },
      { icon: "ram", main: "64GB eMMC Storage", sub: "Expandable NVMe" },
      { icon: "bolt", main: "275 TOPS", sub: "AI Performance" },
    ],
    fullSpecs: [
      { label: "SoC", value: "NVIDIA Jetson Orin NX 16GB" },
      { label: "AI Performance", value: "275 TOPS (INT8)" },
      { label: "Storage", value: "64GB eMMC + M.2 NVMe" },
      { label: "Network", value: "Gigabit Ethernet + Wi-Fi 6" },
      { label: "I/O", value: "4x USB 3.2, HDMI 2.1, GPIO" },
      { label: "Power", value: "10W ~ 25W (adjustable)" },
      { label: "Form Factor", value: "100mm × 80mm × 35mm" },
      { label: "Operating Temp", value: "-25°C ~ 70°C" },
      { label: "Certifications", value: "CE, FCC, AISO Inside" },
      { label: "OS Support", value: "JetPack 6.0 (Ubuntu 22.04)" },
    ],
    bestFor: ["IoT AI Inference", "Smart Factory Sensors", "On-Device NLP"],
    extraCount: 2,
    price: "$3,500 - $5,000",
    matchTags: ["edge", "manufacturing", "real-time", "surveillance", "vision"],
  },
];

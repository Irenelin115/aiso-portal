const advantages = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="24" height="24" rx="3" stroke="#2356D8" strokeWidth="2" fill="none" />
        <rect x="10" y="10" width="16" height="16" rx="2" stroke="#2356D8" strokeWidth="1.5" fill="none" />
        <rect x="14" y="14" width="8" height="8" rx="1" fill="#2356D8" opacity="0.2" />
        <rect x="1" y="14" width="4" height="8" rx="1" fill="#2356D8" />
        <rect x="31" y="14" width="4" height="8" rx="1" fill="#2356D8" />
        <rect x="14" y="1" width="8" height="4" rx="1" fill="#2356D8" />
        <rect x="14" y="31" width="8" height="4" rx="1" fill="#2356D8" />
      </svg>
    ),
    title: "Shattering the Memory Wall",
    description:
      'Shatter the "GPU Memory Wall" and slash TCO by up to 90%. Utilizing Phison\'s aiDAPTIV "Flash-as-Memory" architecture, AISO allows enterprises to fine-tune 70B+ parameter models on workstation-grade hardware. Democratize your compute power and reallocate capital from hardware to innovation, typically deploying at a fraction of traditional server costs',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="18" cy="10" rx="14" ry="5" stroke="#2356D8" strokeWidth="2" fill="none" />
        <path d="M4 10V18" stroke="#2356D8" strokeWidth="2" />
        <path d="M32 10V18" stroke="#2356D8" strokeWidth="2" />
        <ellipse cx="18" cy="18" rx="14" ry="5" stroke="#2356D8" strokeWidth="2" fill="none" />
        <path d="M4 18V26" stroke="#2356D8" strokeWidth="2" />
        <path d="M32 18V26" stroke="#2356D8" strokeWidth="2" />
        <ellipse cx="18" cy="26" rx="14" ry="5" stroke="#2356D8" strokeWidth="2" fill="none" />
      </svg>
    ),
    title: "100% Data Control",
    description:
      "Master your data destiny with 100% on-premise, air-gapped environments that ensure sensitive assets never leave your control. Designed for the 71% of leaders who view AI sovereignty as a survival issue, AISO eliminates public cloud risks and vendor lock-in. Build a private, secure digital fortress that fully protects your proprietary intellectual property.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="12" width="28" height="20" rx="3" stroke="#2356D8" strokeWidth="2" fill="none" />
        <path d="M12 12V9C12 7.34 13.34 6 15 6H21C22.66 6 24 7.34 24 9V12" stroke="#2356D8" strokeWidth="2" />
        <path d="M4 20H32" stroke="#2356D8" strokeWidth="2" />
        <rect x="16" y="17" width="4" height="6" rx="1" fill="#2356D8" opacity="0.3" />
      </svg>
    ),
    title: "Purpose-Built for Business",
    description:
      "Success depends on Inference, not just pre-training. While traditional hardware targets massive pre-training, AISO is engineered for the enterprise's real work: answering questions and executing tasks. Experience 10x faster inference with TTFT under one second, meeting the actual daily operational needs of your business with high-performance localized intelligence.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="5" width="24" height="18" rx="2" stroke="#2356D8" strokeWidth="2" fill="none" />
        <rect x="7" y="9" width="16" height="10" rx="1" fill="#2356D8" opacity="0.1" stroke="#2356D8" strokeWidth="1.5" />
        <path d="M27 14H33V20H27" stroke="#2356D8" strokeWidth="2" />
        <circle cx="30" cy="17" r="2" fill="#2356D8" />
        <path d="M10 26L15 23H25L30 26" stroke="#2356D8" strokeWidth="1.5" />
        <path d="M8 27H22" stroke="#2356D8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "The AI All-in-One Machine",
    description:
      'Eliminate the complexity of fragmented AI deployment with a vertically integrated, "Plug-and-Play" system. By pre-loading containerized models into certified hardware, AISO provides a single point of accountability and verified performance. Why an All-in-One? Because it offers the fastest path to production-ready AI, integrating Taiwan\'s world-class software and hardware ecosystems.',
  },
];

export default function AdvantageSection() {
  return (
    <section className="bg-white px-10 py-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-[32px] font-bold text-[#2356D8] text-center mb-3">
          AISO Advantage
        </h2>
        <p className="text-[16px] font-semibold text-gray-800 text-center max-w-2xl mx-auto mb-14">
          We provide comprehensive AI infrastructure solutions with intelligent
          matching between hardware and software components.
        </p>

        <div className="grid grid-cols-2 gap-6">
          {advantages.map((item, i) => (
            <div
              key={i}
              className="bg-[#F0F4FF] rounded-2xl p-8"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-[17px] font-bold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-[14px] text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

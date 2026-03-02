import CTABanner from "./CTABanner";

const steps = [
  {
    number: "1",
    color: "#9BA8FF",
    title: "Choose Your Path",
    description:
      "Start with either hardware specifications or software requirements based on your priority.",
  },
  {
    number: "2",
    color: "#7B87F5",
    title: "Get Matches",
    description:
      "Our intelligent algorithm finds the best compatible solutions with detailed compatibility scores.",
  },
  {
    number: "3",
    color: "#2356D8",
    title: "Deploy & Scale",
    description:
      "Get full support for deployment, integration, and scaling your AI infrastructure.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-[#F3F4F8] px-10 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-[32px] font-bold text-[#2356D8] text-center mb-3">
          How It Works
        </h2>
        <p className="text-[16px] font-semibold text-gray-800 text-center mb-16">
          Three simple steps to find your perfect AI solution
        </p>

        <div className="grid grid-cols-3 gap-8 mb-16">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center text-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-[18px] font-bold mb-5"
                style={{ backgroundColor: step.color }}
              >
                {step.number}
              </div>
              <h3 className="text-[16px] font-bold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-[14px] text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <CTABanner />
      </div>
    </section>
  );
}

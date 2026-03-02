export default function AboutSection() {
  return (
    <section className="about-bg px-16 py-24">
      <div className="max-w-5xl mx-auto flex items-start gap-16">
        {/* Left: headline */}
        <div className="flex-1 min-w-0">
          <h2 className="text-[36px] font-bold text-gray-900 leading-snug">
            AISO is your
            <br />
            trusted path to private
            <br />
            and powerful AI
          </h2>
        </div>

        {/* Divider */}
        <div className="w-px bg-[#2356D8] self-stretch shrink-0" />

        {/* Right: description */}
        <div className="flex-1 min-w-0">
          <p className="text-[16px] text-gray-700 leading-relaxed">
            Co-founded by TPIsoftware and Phison , AISO sets the 2026 AI
            sovereignty standard. With 12 founding members , we deliver
            integrated &quot;AISO Inside&quot; solutions for global data autonomy.
          </p>
        </div>
      </div>
    </section>
  );
}

import brandLogo from '../../assets/Brand_logo copy.png';
import testimonialImage from '../../assets/Testimonial_image copy.png';

export function TestimonialsSection() {
  return (
    <div className="relative w-full min-h-screen section-enter bg-[#fafafa] overflow-hidden">
      {/* ===== Desktop (>= 768px): two-column, NO fade ===== */}
      <div
        className="hidden md:grid relative min-h-screen w-full"
        style={{ gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)' }}
      >
        <div className="relative z-10 flex flex-col justify-center px-[clamp(2rem,5vw,4rem)] pt-16 pb-16">
          {/* Desktop content logo */}
          <div className="mb-14">
            <img
              src={brandLogo}
              alt="Uruz Performance"
              className="h-16 w-auto object-contain opacity-90"
              draggable={false}
            />
          </div>

          <h2
            className="font-semibold text-gray-900 leading-[1.05] tracking-[-0.02em] mb-8 max-w-xl"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.5rem)' }}
          >
            "I never thought I'd feel this strong again."
          </h2>

          <p
            className="text-gray-600 leading-[1.75] max-w-lg font-light"
            style={{ fontSize: 'clamp(0.95rem, 1.15vw, 1.125rem)' }}
          >
            At 192 cm tall, my client had experienced both ends of the spectrum. After once weighing
            over 105 kg, a series of health challenges caused his weight to drop to just 74 kg.
            Together, we built a training plan that fit his demanding, desk-based job, worked around
            his knee issues, and balanced muscle growth with cardiovascular fitness. Today, he
            weighs 95 kg, feels significantly stronger, and has noticeably improved his endurance.
            His journey is a reminder that lasting progress doesn't come from perfect
            circumstances—it comes from a plan that fits your life and the consistency to stick with
            it.
          </p>
        </div>

        {/* Right: testimonial image — clean edges, no fade */}
        <div className="relative h-full overflow-hidden">
          <img
            src={testimonialImage}
            alt="Client testimonial"
            className="absolute inset-0 h-full w-full object-cover object-center"
            draggable={false}
          />
        </div>
      </div>

      {/* ===== Mobile (< 768px): stacked vertically, no fade, no content logo ===== */}
      <div className="md:!hidden flex flex-col w-full pt-14">
        <div className="px-6 pt-8 pb-10">
          <h2 className="text-[1.75rem] font-semibold text-gray-900 leading-[1.1] tracking-[-0.02em] mb-6">
            "I never thought I'd feel this strong again."
          </h2>

          <p className="text-[15px] text-gray-600 leading-[1.7] font-light">
            At 192 cm tall, my client had experienced both ends of the spectrum. After once weighing
            over 105 kg, a series of health challenges caused his weight to drop to just 74 kg.
            Together, we built a training plan that fit his demanding, desk-based job, worked around
            his knee issues, and balanced muscle growth with cardiovascular fitness. Today, he
            weighs 95 kg, feels significantly stronger, and has noticeably improved his endurance.
            His journey is a reminder that lasting progress doesn't come from perfect
            circumstances—it comes from a plan that fits your life and the consistency to stick with
            it.
          </p>
        </div>

        <div className="relative w-full">
          <img
            src={testimonialImage}
            alt="Client testimonial"
            className="w-full object-cover object-center"
            style={{ aspectRatio: '4 / 5' }}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}

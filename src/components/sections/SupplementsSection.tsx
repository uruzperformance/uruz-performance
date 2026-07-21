import { ArrowUpRight } from 'lucide-react';
import brandLogo from '../../assets/Brand_logo copy.png';
import fireboodImage from '../../assets/Fireblood_image copy.png';

const AFFILIATE_URL = 'https://getfireblood.com/?fpr=adrian_fitness';

export function SupplementsSection() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden section-enter supp-glow">
      {/* ===== Desktop (>= 768px): two-column hero with fade ===== */}
      <div
        className="relative hidden min-h-screen w-full md:grid"
        style={{
          gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
        }}
      >
        {/* Left: content */}
        <div className="relative z-10 flex flex-col justify-center px-[clamp(2rem,5vw,4rem)] pb-16 pt-16">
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
            className="mb-6 max-w-xl font-semibold leading-[1.05] tracking-[-0.02em] text-gray-900"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.5rem)' }}
          >
            My daily go-to.
          </h2>

          <p
            className="mb-12 max-w-lg font-light leading-[1.7] text-gray-600"
            style={{ fontSize: 'clamp(0.95rem, 1.15vw, 1.125rem)' }}
          >
            Fireblood is an all-in-one daily formula with vitamins, minerals and amino acids in one
            place. I like it because it's built on ingredients we already know and use—not trendy
            compounds or proprietary blends with hidden doses. Everything is fully disclosed, with
            no fillers, artificial sweeteners, or flavourings. It keeps my supplement routine
            simple, so I can focus on training, eating well, and staying consistent.
          </p>

          <div>
            <a
              href={AFFILIATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gray-900 px-7 py-[14px] font-medium tracking-[0.02em] text-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 hover:shadow-[0_2px_4px_rgba(0,0,0,0.05),0_8px_24px_rgba(0,0,0,0.1)] active:bg-gray-950"
              style={{ fontSize: 'clamp(0.75rem, 0.85vw, 0.8125rem)' }}
            >
              <span>TRY FIREBLOOD HERE</span>

              <ArrowUpRight
                size={15}
                strokeWidth={2}
                className="opacity-60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </a>
          </div>

          <p className="mt-5 text-[11px] leading-relaxed tracking-wide text-gray-400">
            Affiliate link. I only recommend products I personally use.
          </p>
        </div>

        {/* Right: Fireblood image */}
        <div className="pointer-events-none relative flex h-full select-none items-center justify-center overflow-hidden">
          <img
            src={fireboodImage}
            alt="Fireblood supplement"
            className="fade-right relative h-full w-full object-cover object-center"
            draggable={false}
          />
        </div>
      </div>

      {/* ===== Mobile (< 768px): overlapping text/image composition ===== */}
      <div className="relative min-h-screen w-full overflow-hidden md:hidden">
        {/* Text content */}
        <div className="relative z-10 flex min-h-screen w-[62%] flex-col justify-center px-5 pb-10 pt-20">
          <h2 className="mb-5 text-[1.625rem] font-semibold leading-[1.08] tracking-[-0.02em] text-gray-900">
            My daily go-to.
          </h2>

          <p className="mb-8 text-[13px] font-light leading-[1.65] text-gray-600">
            Fireblood is an all-in-one daily formula with vitamins, minerals and amino acids in one
            place. I like it because it's built on ingredients we already know and use—not trendy
            compounds or proprietary blends with hidden doses. Everything is fully disclosed, with
            no fillers, artificial sweeteners, or flavourings. It keeps my supplement routine
            simple, so I can focus on training, eating well, and staying consistent.
          </p>

          <a
            href={AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gray-900 px-5 py-3 text-[11px] font-medium tracking-[0.02em] text-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:bg-gray-800 active:bg-gray-950"
          >
            <span>TRY FIREBLOOD HERE</span>

            <ArrowUpRight
              size={14}
              strokeWidth={2}
              className="opacity-60 transition-all duration-200 group-hover:opacity-100"
            />
          </a>

          <p className="mt-4 text-[10px] leading-relaxed tracking-wide text-gray-400">
            Affiliate link. I only recommend products I personally use.
          </p>
        </div>

        {/* Fireblood image */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[58%] select-none overflow-hidden">
          <img
            src={fireboodImage}
            alt="Fireblood supplement"
            className="fade-right absolute inset-0 h-full w-full object-cover object-center"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
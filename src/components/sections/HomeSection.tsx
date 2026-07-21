import { ArrowUpRight } from 'lucide-react';
import brandLogo from '../../assets/Brand_logo copy.png';
import portrait from '../../assets/Professional_portrait copy.png';

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSd7QhXCbmT4FExyaEPkeXbjX_pEKuBZBpmx8BHYvt13YBmTIw/viewform?usp=header';

export function HomeSection() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden section-enter home-glow">
      {/* Desktop */}
      <div
        className="relative hidden min-h-screen w-full md:grid"
        style={{
          gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
        }}
      >
        <div className="relative z-10 flex flex-col justify-center px-[clamp(2rem,5vw,4rem)] pb-16 pt-16">
          <div className="mb-14">
            <img
              src={brandLogo}
              alt="Uruz Performance"
              className="h-16 w-auto object-contain opacity-90"
              draggable={false}
            />
          </div>

          <h1
            className="mb-6 max-w-xl font-semibold leading-[1.05] tracking-[-0.02em] text-gray-900"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.5rem)' }}
          >
            Your body is your first instrument.
          </h1>

          <p
            className="mb-5 max-w-lg font-light leading-[1.7] text-gray-600"
            style={{ fontSize: 'clamp(0.95rem, 1.15vw, 1.125rem)' }}
          >
            Build a physique that looks as strong as it performs. Train for more than appearance.
            Develop strength, resilience, and confidence through consistent training—the same
            qualities that define musical excellence.
          </p>

          <p
            className="mb-12 max-w-md leading-relaxed text-gray-500"
            style={{ fontSize: 'clamp(0.75rem, 0.9vw, 0.875rem)' }}
          >
            Complete the short form below so I can understand your goals. I'll get back to you with more information and pricing—no obligation.
          </p>

          <div>
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gray-900 px-7 py-[14px] font-medium tracking-[0.02em] text-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 hover:shadow-[0_2px_4px_rgba(0,0,0,0.05),0_8px_24px_rgba(0,0,0,0.1)] active:bg-gray-950"
              style={{ fontSize: 'clamp(0.75rem, 0.85vw, 0.8125rem)' }}
            >
              <span>START HERE</span>

              <ArrowUpRight
                size={15}
                strokeWidth={2}
                className="opacity-60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </a>
          </div>
        </div>

        <div className="pointer-events-none relative h-full select-none overflow-hidden">
          <img
            src={portrait}
            alt="Coach portrait"
            className="fade-right absolute inset-0 h-full w-full object-cover object-[center_top]"
            draggable={false}
          />
        </div>
      </div>

      {/* Mobile */}
      <div className="relative min-h-screen w-full overflow-hidden md:hidden">
        <div className="relative z-10 flex min-h-screen w-[62%] flex-col justify-center px-5 pb-10 pt-20">
          <h1 className="mb-5 text-[1.625rem] font-semibold leading-[1.08] tracking-[-0.02em] text-gray-900">
            Your body is your first instrument.
          </h1>

          <p className="mb-4 text-[13px] font-light leading-[1.65] text-gray-600">
            Build a physique that looks as strong as it performs. Train for more than appearance.
            Develop strength, resilience, and confidence through consistent training—the same
            qualities that define musical excellence.
          </p>

          <p className="mb-8 text-[12px] leading-relaxed text-gray-500">
            Complete the short form below so I can understand your goals. I'll get back to you with more information and pricing—no obligation.
          </p>

          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gray-900 px-5 py-3 text-[11px] font-medium tracking-[0.02em] text-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:bg-gray-800 active:bg-gray-950"
          >
            <span>START HERE</span>

            <ArrowUpRight
              size={14}
              strokeWidth={2}
              className="opacity-60 transition-all duration-200 group-hover:opacity-100"
            />
          </a>
        </div>

        <div className="pointer-events-none absolute inset-y-0 right-0 w-[58%] select-none overflow-hidden">
          <img
            src={portrait}
            alt="Coach portrait"
            className="fade-right absolute inset-0 h-full w-full object-cover object-[52%_top]"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
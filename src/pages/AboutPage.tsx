import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EndlessKnotIcon, SafeImage } from '../components/DigniteMark';

const CORE_VALUES = [
  {
    name: 'Human Dignity',
    detail: 'Recognising the inherent worth and honour of every human being without exception.',
  },
  {
    name: 'Compassion',
    detail: 'Meeting vulnerability with sincere empathy, attentive listening, and gentle care.',
  },
  {
    name: 'Equality',
    detail: 'Ensuring every voice counts equally regardless of age, background, or status.',
  },
  {
    name: 'Respect',
    detail: 'Honouring lived experience, personal agency, and cultural traditions across generations.',
  },
  {
    name: 'Intergenerational Connection',
    detail: 'Weaving authentic mutual relationships between youth, children, and older adults.',
  },
  {
    name: 'Empowerment',
    detail: 'Nurturing self-reliance, confidence, and practical opportunities to thrive.',
  },
  {
    name: 'Inclusivity',
    detail: 'Opening welcoming spaces where nobody is left unseen, isolated, or forgotten.',
  },
  {
    name: 'Community Participation',
    detail: 'Turning shared care into collective civic responsibility and lasting action.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div>
      {/* Editorial Banner */}
      <section className="bg-gingham-subtle border-b border-[#C9DDF5] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
            About Project Dignité
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#172B55] text-balance">
            More Than a Project. A Movement.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#172B55]/80 leading-relaxed max-w-2xl mx-auto">
            Everyone deserves dignity, connection, and the opportunity to thrive. Dignité is a youth-led community service initiative restoring dignity, health equity, and shared joy across generations.
          </p>
        </div>
      </section>

      {/* Our Story & Why Dignité */}
      <section className="py-16 bg-white border-b border-[#E4F0FC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
              Our Story
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[#172B55]">
              Youth Driven. Built on Empathy and Action.
            </h2>
            <p className="text-sm sm:text-base text-[#172B55]/80 leading-relaxed">
              Project Dignité was created by young changemakers united by a conviction that social impact begins when we recognise the full humanity of every person in our community. Rather than treating service as distant charity, Dignité builds a movement rooted in presence, mutual respect, and collective participation.
            </p>
            <p className="text-sm sm:text-base text-[#172B55]/80 leading-relaxed">
              From restoring dignity and joy to vulnerable children and older adults, to promoting health equity and fostering self-reliance in underserved communities, we believe young people hold tremendous capacity to bridge divides and strengthen society from the ground up.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-[#C9DDF5] bg-[#F7FAFE] p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#E4F0FC] p-2.5 border border-[#C9DDF5]">
                <EndlessKnotIcon className="w-7 h-7" color="#1746B8" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1746B8]">
                  Why Dignité?
                </p>
                <h3 className="font-editorial text-2xl font-semibold text-[#172B55]">
                  The Meaning Behind Our Name
                </h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-[#172B55]/80 leading-relaxed">
              <em>Dignité</em>—the French word for dignity—captures the fundamental worth of every human being. It is not merely about meeting material needs; it is about ensuring that every child, youth, and elder feels respected, included, valued, and empowered to live with confidence.
            </p>
            <p className="text-sm text-[#1746B8] font-editorial italic pt-2 border-t border-[#E4F0FC]">
              “Dignity has no age. Kindness has no boundaries. Connection has no limits.”
            </p>
          </div>
        </div>
      </section>

      {/* Connecting Generations (Key Visual Section) */}
      <section className="py-16 lg:py-20 bg-[#E4F0FC]/40 border-b border-[#C9DDF5]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-3xl bg-white p-3.5 border border-[#C9DDF5] shadow-xs flex flex-col">
                <div className="flex-1 min-h-[280px] rounded-2xl overflow-hidden">
                  <SafeImage
                    src="/src/assets/images/about_generations_dialogue_1796129999694.jpg"
                    alt="Young volunteer and elderly woman smiling while sharing memories over a photo album"
                    fallbackTitle="Connecting Generations"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
                Our Signature Bridge
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#172B55]">
                Connecting Generations
              </h2>
              <p className="text-sm sm:text-base text-[#172B55]/80 leading-relaxed">
                Connection is never one-directional. When young people and older generations spend meaningful time together, both gain something irreplaceable: elders bring perspective, cultural memory, and steadiness; young people bring warmth, curiosity, and fresh energy.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-white border border-[#C9DDF5] p-4">
                  <h4 className="font-editorial text-base font-semibold text-[#172B55]">
                    What Youth Contribute
                  </h4>
                  <p className="mt-1 text-xs text-[#172B55]/75 leading-relaxed">
                    Attentive companionship, digital literacy support, creative workshops, and joyful energy.
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-[#C9DDF5] p-4">
                  <h4 className="font-editorial text-base font-semibold text-[#172B55]">
                    What Elders Share
                  </h4>
                  <p className="mt-1 text-xs text-[#172B55]/75 leading-relaxed">
                    Lived wisdom, storytelling, resilience, patience, and grounding community continuity.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  to="/initiatives"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1746B8] hover:text-[#172B55]"
                >
                  <span>See how we bring this to life</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
              What Guides Us
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#172B55]">
              Our Core Values
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.name}
                className="rounded-2xl border border-[#C9DDF5] bg-[#F7FAFE] p-6 transition-colors duration-150 hover:bg-white"
              >
                <span className="text-xs font-semibold text-[#1746B8] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-[#172B55]">
                  {val.name}
                </h3>
                <p className="mt-2 text-xs text-[#172B55]/75 leading-relaxed">
                  {val.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

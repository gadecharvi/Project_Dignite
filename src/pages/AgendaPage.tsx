import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { EndlessKnotIcon } from '../components/DigniteMark';

const OBJECTIVES = [
  {
    num: '01',
    title: 'Intergenerational Connection',
    description:
      'Encourage meaningful interactions, shared learning, and mutual companionship between younger and older generations.',
  },
  {
    num: '02',
    title: 'Child Welfare',
    description:
      'Support vulnerable children through compassion, learning encouragement, awareness, and active community participation.',
  },
  {
    num: '03',
    title: 'Elderly Well-being',
    description:
      'Promote dignity, companionship, inclusion, and everyday joy among older individuals in families and care spaces.',
  },
  {
    num: '04',
    title: 'Health Equity',
    description:
      'Encourage preventive health awareness and access to healthier, more equitable community environments.',
  },
  {
    num: '05',
    title: 'Self-Reliance',
    description:
      'Promote practical empowerment, independence, and sustainable opportunities for underserved communities.',
  },
  {
    num: '06',
    title: 'Youth Empowerment',
    description:
      'Inspire young people to step forward with empathy, leadership, and ownership in meaningful social change.',
  },
  {
    num: '07',
    title: 'Community Engagement',
    description:
      'Build a lasting culture of volunteering, kindness, civic participation, and collective responsibility.',
  },
];

const EXPECTED_IMPACT = [
  'Stronger, more respectful relationships across generations.',
  'Greater community awareness of social and health inequalities.',
  'More inclusive neighbourhoods where children and elders feel valued.',
  'Increased youth participation in purposeful, ethical social service.',
  'Improved everyday recognition of human dignity and mutual respect.',
  'Greater community empowerment and shared self-reliance.',
];

export const AgendaPage: React.FC = () => {
  return (
    <div>
      {/* Header */}
      <section className="bg-gingham-subtle border-b border-[#C9DDF5] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1746B8]">
            Vision, Mission & Objectives
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#172B55] text-balance">
            Our Agenda. Our Responsibility.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#172B55]/80 max-w-2xl mx-auto">
            Rise Together, Impact Together — a clear commitment to restoring worth, advancing health equity, and uniting generations.
          </p>
        </div>
      </section>

      {/* Vision & Mission Editorial Spread */}
      <section className="py-16 bg-white border-b border-[#E4F0FC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-[#1746B8] text-white p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9DDF5]">
                Our Vision
              </span>
              <h2 className="mt-4 font-editorial text-2xl sm:text-3xl font-medium leading-snug">
                To create a society where every generation is valued, every individual is treated with dignity, and every community has the opportunity to thrive.
              </h2>
            </div>
            <div className="mt-8 pt-4 border-t border-white/20 flex items-center gap-2 text-xs text-[#E4F0FC]">
              <EndlessKnotIcon className="w-5 h-5" color="#FFFFFF" />
              <span>Dignity for Every Generation</span>
            </div>
          </div>

          <div className="rounded-3xl bg-gingham-soft border border-[#C9DDF5] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
                Our Mission
              </span>
              <h2 className="mt-4 font-editorial text-2xl sm:text-3xl font-medium text-[#172B55] leading-snug">
                To restore dignity and joy to vulnerable children and the elderly, promote health equity, encourage self-reliance and strengthen communities through meaningful service and intergenerational connections.
              </h2>
            </div>
            <div className="mt-8 pt-4 border-t border-[#C9DDF5] text-xs font-medium text-[#1746B8]">
              Action · Empathy · Inclusion · Community Participation
            </div>
          </div>
        </div>
      </section>

      {/* 7 Objectives */}
      <section className="py-16 lg:py-20 bg-[#F7FAFE] border-b border-[#E4F0FC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
              Seven Pillars of Work
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#172B55]">
              Our Objectives
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OBJECTIVES.map((obj) => (
              <div
                key={obj.num}
                className="rounded-2xl border border-[#C9DDF5] bg-white p-7 flex flex-col justify-between transition-shadow duration-200 hover:shadow-sm"
              >
                <div>
                  <span className="text-xs font-semibold tracking-widest text-[#1746B8] tabular-nums">
                    {obj.num}
                  </span>
                  <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#172B55]">
                    {obj.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#172B55]/80 leading-relaxed">
                    {obj.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expected Impact */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#C9DDF5] bg-[#E4F0FC]/40 p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1746B8]">
              Intended Outcomes
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#172B55]">
              Expected Impact
            </h2>
            <p className="mt-2 text-sm text-[#172B55]/75">
              These are the long-term social outcomes our programmes are built to nurture—measured transparently as our initiatives unfold.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXPECTED_IMPACT.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-white border border-[#C9DDF5] p-4"
                >
                  <span className="mt-0.5 rounded-full bg-[#E4F0FC] p-1 text-[#1746B8] shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm text-[#172B55]">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#C9DDF5] flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#172B55]/80">
                Want to help turn these objectives into everyday community care?
              </p>
              <Link
                to="/join"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1746B8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172B55] transition-colors"
              >
                <span>Join Our Movement</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

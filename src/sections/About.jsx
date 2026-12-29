// src/sections/About.jsx
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader, SectionReveal } from '../components/Index';

const FACT_KEYS = ['games', 'technology', 'collaboration'];

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="section">
      <SectionReveal className="mx-auto grid max-w-6xl grid-cols-1 gap-x-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} />
        </div>

        <div className="lg:col-span-6 lg:pt-8">
          <p className="text-lg leading-8 text-gray-200">{t('about.description')}</p>
          <dl className="mt-8 space-y-5">
            {FACT_KEYS.map((key) => (
              <div key={key}>
                <dt className="font-semibold text-white">{t(`about.facts.${key}.label`)}</dt>
                <dd className="mt-1 leading-7 text-gray-300">{t(`about.facts.${key}.value`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionReveal>
    </section>
  );
};

export default About;

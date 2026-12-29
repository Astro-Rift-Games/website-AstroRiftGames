// src/sections/Services.jsx
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader, SectionReveal } from '../components/Index';
import { scrollToSection } from '../utils/scrollToSection';

const SERVICE_KEYS = ['custom', 'advergames', 'production'];

const Services = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="section section--raised">
      <SectionReveal className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={t('services.eyebrow')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {SERVICE_KEYS.map((key) => (
            <li key={key} className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8 md:py-9">
              <h3 className="text-xl font-bold leading-snug text-white md:col-span-5 md:text-2xl">
                {t(`services.items.${key}.title`)}
              </h3>
              <p className="text-lg leading-8 text-gray-300 md:col-span-7">
                {t(`services.items.${key}.description`)}
              </p>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={(event) => scrollToSection(event, '#contact')}
          className="btn btn-primary mt-10"
        >
          {t('services.cta')}
        </a>
      </SectionReveal>
    </section>
  );
};

export default Services;

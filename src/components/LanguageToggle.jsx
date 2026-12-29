import { useLanguage } from '../contexts/LanguageContext';

const LANGUAGES = ['es', 'en'];

const LanguageToggle = () => {
  const { currentLanguage, toggleLanguage, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="language-toggle"
      aria-label={t('nav.switchLanguage')}
    >
      {LANGUAGES.map((language) => (
        <span
          key={language}
          className={language === currentLanguage ? 'language-toggle__active' : undefined}
        >
          {language.toUpperCase()}
        </span>
      ))}
    </button>
  );
};

export default LanguageToggle;

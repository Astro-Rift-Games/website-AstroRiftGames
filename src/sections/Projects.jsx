// src/sections/Projects.jsx
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader, SectionReveal } from '../components/Index';
import gameplayDojo from '../assets/slash/gameplay-dojo.webp';
import gameplayForest from '../assets/slash/gameplay-forest.webp';
import gameplayCave from '../assets/slash/gameplay-cave.webp';
import gameplayBoss from '../assets/slash/gameplay-boss.webp';

const SLASH_TRAILER_URL = 'https://www.youtube.com/watch?v=GoBtHEHc7IM';

const FeaturedGame = () => {
  const { t } = useLanguage();
  const game = t('projects.games.slash');

  const stills = [
    { src: gameplayForest, alt: game.screenshots.forest },
    { src: gameplayCave, alt: game.screenshots.cave },
    { src: gameplayBoss, alt: game.screenshots.boss }
  ];

  const facts = [
    { label: t('projects.facts.genre'), value: game.genre },
    { label: t('projects.facts.platform'), value: t('projects.facts.platformVal') },
    { label: t('projects.facts.status'), value: t('projects.facts.statusVal') }
  ];

  return (
    <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-8">
        <a
          href={SLASH_TRAILER_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={game.watchTrailerOnYoutube}
          className="trailer-link"
        >
          <img
            src={gameplayDojo}
            alt=""
            width="1280"
            height="720"
            loading="lazy"
            className="block h-auto w-full"
          />
          <span className="trailer-link__label" aria-hidden="true">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            {t('projects.watchTrailer')}
          </span>
        </a>

        <ul className="mt-3 grid grid-cols-3 gap-3">
          {stills.map((still) => (
            <li key={still.src}>
              <img
                src={still.src}
                alt={still.alt}
                width="640"
                height="360"
                loading="lazy"
                className="block h-auto w-full rounded"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-4">
        <img
          src="/images/SlashEmOut.png"
          alt=""
          width="640"
          height="360"
          loading="lazy"
          className="mb-6 hidden h-auto w-full rounded lg:block"
        />
        <p className="mb-2 text-sm font-semibold text-violet-300">{t('projects.latestRelease')}</p>
        <h3 className="text-3xl font-bold leading-tight text-white">{game.title}</h3>
        <p className="mt-3 text-xl font-semibold text-white">{game.hook}</p>
        <p className="mt-3 leading-7 text-gray-300">{game.description}</p>

        <dl className="mt-6 space-y-2 text-base">
          {facts.map((fact) => (
            <div key={fact.label} className="flex gap-3">
              <dt className="w-24 shrink-0 text-gray-400">{fact.label}</dt>
              <dd className="text-gray-100">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <a
          href={game.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block w-52 rounded-lg"
        >
          <img src={game.storeBadge} alt={game.storeLabel} className="block h-auto w-full" />
        </a>
      </div>
    </article>
  );
};

const SecondaryGame = ({ game }) => {
  const { t } = useLanguage();

  return (
    <article>
      <img
        src={game.image}
        alt=""
        loading="lazy"
        className="aspect-video w-full rounded-lg object-cover"
      />
      <h4 className="mt-5 text-2xl font-bold text-white">{game.title}</h4>
      <p className="mt-1 text-base text-violet-300">{game.genre}</p>
      <p className="mt-3 max-w-xl leading-7 text-gray-300">{game.description}</p>
      <a
        href={game.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t('projects.viewOnItch')}: ${game.title}`}
        className="text-link mt-3 inline-flex min-h-11 items-center"
      >
        {t('projects.viewOnItch')}
      </a>
    </article>
  );
};

const Projects = () => {
  const { t } = useLanguage();

  const secondaryGames = [
    {
      ...t('projects.games.corvus'),
      image: '/images/corvus_logo_SinNombre.png',
      link: 'https://astroriftgames.itch.io/project-corvus'
    },
    {
      ...t('projects.games.muecas'),
      image: '/images/MuecasGameLogo.jpg',
      link: 'https://astroriftgames.itch.io/muecas'
    }
  ];

  return (
    <section id="projects" className="section">
      <SectionReveal className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={t('projects.eyebrow')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <FeaturedGame />

        <h3 className="mb-8 mt-20 text-2xl font-bold text-white md:mt-24">
          {t('projects.otherProjects')}
        </h3>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
          {secondaryGames.map((game) => (
            <SecondaryGame key={game.link} game={game} />
          ))}
        </div>
      </SectionReveal>
    </section>
  );
};

export default Projects;

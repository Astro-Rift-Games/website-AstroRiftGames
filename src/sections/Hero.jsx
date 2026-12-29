// src/sections/Hero.jsx
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { scrollToSection } from '../utils/scrollToSection';
import heroBanner from '../assets/Banner.png';
import teaser from '../assets/videos/teaser.mp4';
import teaserSmall from '../assets/videos/teaser-small.mp4';
import teaserPoster from '../assets/slash/poster.webp';

const GameplayVideo = () => {
  const { t } = useLanguage();
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Autoplay can be blocked (e.g. low power mode); the poster stays visible then.
    videoRef.current?.play().catch(() => {});
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div className="hero-media">
      <video
        ref={videoRef}
        className="hero-media__video"
        poster={teaserPoster}
        aria-label={t('hero.videoLabel')}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={teaserSmall} type="video/mp4" media="(max-width: 1023px)" />
        <source src={teaser} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={togglePlayback}
        className="hero-media__toggle"
        aria-label={isPlaying ? t('hero.pauseVideo') : t('hero.playVideo')}
      >
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d={isPlaying ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5v14l11-7z'} />
        </svg>
      </button>
    </div>
  );
};

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="hero">
      <GameplayVideo />

      <div className="hero__content">
        <h1 className="sr-only">Astro Rift Games</h1>
        <img
          src={heroBanner}
          alt=""
          className="mb-7 h-auto w-full max-w-[17rem] sm:max-w-[22rem] 2xl:max-w-[26rem]"
        />

        <p className="font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.01em] text-white md:text-[2.75rem] lg:text-[clamp(2.2rem,3.1vw,4.6rem)]">
          <span className="block text-balance">{t('hero.headlineLine1')}</span>
          <span className="block text-balance">{t('hero.headlineLine2')}</span>
        </p>

        <p className="mt-5 max-w-md text-lg leading-8 text-gray-200 2xl:max-w-lg 2xl:text-xl 2xl:leading-9">
          {t('hero.supportingText')}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            onClick={(event) => scrollToSection(event, '#projects')}
            className="btn btn-primary"
          >
            {t('hero.viewGames')}
          </a>
          <a
            href="#services"
            onClick={(event) => scrollToSection(event, '#services')}
            className="btn btn-secondary"
          >
            {t('hero.viewServices')}
          </a>
        </div>

        <p className="mt-8 text-base text-gray-300">
          {t('hero.latestReleaseLabel')}{' '}
          <a
            href={t('projects.games.slash.storeUrl')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {t('hero.latestReleaseTitle')}
          </a>
        </p>
      </div>
    </section>
  );
};

export default Hero;

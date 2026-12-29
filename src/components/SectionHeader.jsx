const SectionHeader = ({ eyebrow, title, subtitle }) => (
  <header className="mb-10 max-w-3xl md:mb-14">
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-violet-300">
      {eyebrow}
    </p>
    <h2 className="text-3xl font-bold leading-tight text-white md:text-[2.6rem]">{title}</h2>
    {subtitle && (
      <p className="mt-4 text-lg leading-8 text-gray-300 md:text-xl">{subtitle}</p>
    )}
  </header>
);

export default SectionHeader;

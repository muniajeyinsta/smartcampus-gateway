export default function SectionHeading({ title, children, align = 'left' }) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <h2 className="text-3xl leading-tight md:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-ink-muted">{children}</p>}
    </div>
  );
}

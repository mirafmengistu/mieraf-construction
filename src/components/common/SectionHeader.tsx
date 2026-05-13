interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeader = ({ badge, title, subtitle, centered = true }: SectionHeaderProps) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    {badge && (
      <span className="text-orange font-bold uppercase tracking-widest text-sm">{badge}</span>
    )}
    <h2 className="text-4xl md:text-5xl mt-4 mb-6">{title}</h2>
    {subtitle && <p className="text-slate text-lg max-w-2xl mx-auto">{subtitle}</p>}
    <div className={`w-20 h-1 bg-orange ${centered ? 'mx-auto' : ''} mt-6`} />
  </div>
);
import { Counter } from '../common/Counter';
import { homeStatsData } from '../../data/stats';

export const Stats = () => (
  <section className="bg-navy py-12 border-y border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {homeStatsData.map((stat, i) => (
          <div key={i} className="text-center md:text-left md:border-l border-white/10 md:pl-8 first:border-l-0 first:pl-0">
            <div className="text-3xl md:text-5xl font-display font-extrabold text-white mb-2">
              {stat.prefix}<Counter value={stat.value} />{stat.suffix}
            </div>
            <div className="text-slate text-sm font-medium uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
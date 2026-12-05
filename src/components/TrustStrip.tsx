import { BadgeCheck, RotateCcw, ShieldCheck, Truck } from 'lucide-react';

const guarantees = [
  {
    icon: ShieldCheck,
    title: '1-year warranty',
    description: 'Free 12-month hardware coverage on every single order.',
  },
  {
    icon: RotateCcw,
    title: '30-day money-back',
    description: 'Try it out at home. Free returns if it is not the right fit.',
  },
  {
    icon: BadgeCheck,
    title: '25+ point inspection',
    description: 'Restored and certified by vetted US electronics specialists.',
  },
  {
    icon: Truck,
    title: 'Free standard shipping',
    description: 'Fast, tracked US delivery included with every device.',
  },
];

export function TrustStrip() {
  return (
    <section id="why-backmarket" className="bm-trust-strip" aria-label="The Back Market Promise">
      <div className="bm-container">
        <div className="bm-trust-grid">
          {guarantees.map((item) => {
            const Icon = item.icon;
            return (
              <div className="bm-trust-card" key={item.title}>
                <span className="bm-trust-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

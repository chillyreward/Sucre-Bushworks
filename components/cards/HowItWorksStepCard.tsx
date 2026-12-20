export interface HowItWorksStepCardProps {
  number: string;
  title: string;
  description: string;
}

export function HowItWorksStepCard({ number, title, description }: HowItWorksStepCardProps) {
  return (
    <div className="rounded-3xl bg-white p-7 ring-1 ring-black/5">
      <span className="display text-5xl text-campfire-gold">{number}</span>
      <h3 className="mt-4 font-serif text-2xl text-text-dark">{title}</h3>
      <p className="mt-2 text-sm text-muted-text">{description}</p>
    </div>
  );
}

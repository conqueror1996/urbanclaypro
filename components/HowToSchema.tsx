'use client';
import JsonLd from './JsonLd';

interface Step { name: string; text: string; image?: string; }

interface HowToSchemaProps {
  name: string;
  description: string;
  totalTime?: string;
  estimatedCost?: { currency: string; value: string };
  steps: Step[];
  image?: string;
}

export default function HowToSchema({ name, description, totalTime, estimatedCost, steps, image }: HowToSchemaProps) {
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name,
      description,
      ...(totalTime && { totalTime }),
      ...(estimatedCost && { estimatedCost: { '@type': 'MonetaryAmount', currency: estimatedCost.currency, value: estimatedCost.value } }),
      ...(image && { image }),
      step: steps.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.name,
        text: s.text,
        ...(s.image && { image: s.image }),
      })),
    }} />
  );
}

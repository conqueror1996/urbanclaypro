'use client';
import JsonLd from './JsonLd';

interface SpeakableSchemaProps {
  url: string;
  cssSelectors?: string[];
}

export default function SpeakableSchema({ url, cssSelectors = ['h1', '.hero-description', '.faq-answer'] }: SpeakableSchemaProps) {
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      url,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: cssSelectors,
      },
    }} />
  );
}

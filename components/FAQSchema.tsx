import JsonLd from './JsonLd';
import {
    CLASSIC_HOMEPAGE_FAQS,
    HYBRID_HOMEPAGE_FAQS,
    type HomepageFaqItem,
} from '@/lib/seo-faqs';

export { CLASSIC_HOMEPAGE_FAQS, HYBRID_HOMEPAGE_FAQS, type HomepageFaqItem };

export default function FAQSchema({ range = 'clay' }: { range?: 'clay' | 'hybrid' }) {
    const items = range === 'hybrid' ? HYBRID_HOMEPAGE_FAQS : CLASSIC_HOMEPAGE_FAQS;
    const faqData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": items.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
            }
        }))
    };

    return <JsonLd data={faqData} />;
}

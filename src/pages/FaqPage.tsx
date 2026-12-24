import React from 'react';
import PlushDeskFaq, { type PlushFaqItem } from '../components/ui/plush-desk-faq';
import { FAQ_ITEMS } from '../data/faqs';

const FEATURED_ITEMS: PlushFaqItem[] = FAQ_ITEMS.slice(0, 7).map((item) => ({
  q: item.question,
  a: item.answer,
}));

export const FaqPage: React.FC = () => {
  return (
    <div className="bg-white">
      <PlushDeskFaq
        title={['Good questions,', 'honest answers']}
        items={FEATURED_ITEMS}
        email="info@feonkpay.com"
        defaultOpen={0}
        height="760px"
      />
    </div>
  );
};

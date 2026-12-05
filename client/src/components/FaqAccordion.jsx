import { useState } from 'react';

export default function FaqAccordion({ items, idPrefix = 'faq' }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${idPrefix}-panel-${idx}`;
        return (
          <div className="faq-item" key={item.q}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span>{item.q}</span>
              <span className="faq-icon" aria-hidden="true">+</span>
            </button>
            <div id={panelId} className={`faq-panel${isOpen ? ' open' : ''}`}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

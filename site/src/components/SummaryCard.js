import React from 'react';
import { translate } from '@docusaurus/Translate';

function SummaryRow({ term, definition }) {
  return (
    <div>
      <dt>{term}</dt>
      <dd>{definition}</dd>
    </div>
  );
}

export default function SummaryCard({ name, computerType, mpType, language }) {
  return (
    <div className="summary-card">
      <h3>{name}</h3>
      <dl>
        {computerType && (
          <SummaryRow
            term={translate({
              id: 'summaryCard.computer',
              message: 'Computer',
            })}
            definition={computerType}
          />
        )}
        {mpType && (
          <SummaryRow
            term={translate({
              id: 'summaryCard.microprocessor',
              message: 'Microprocessor',
            })}
            definition={mpType}
          />
        )}
        {language && (
          <SummaryRow
            term={translate({
              id: 'summaryCard.language',
              message: 'Language',
            })}
            definition={language}
          />
        )}
      </dl>
    </div>
  );
}

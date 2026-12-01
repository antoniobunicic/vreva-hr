'use client';
import React from 'react';
import { useTranslation } from 'react-i18next';

// Typographic article cover: one headline number from the article set large on
// a brand colour, category in mono, optionally a short line leading into the
// number (coverNote). Pure CSS — no image to produce per article.
function ArticleCover({ article, size = 'thumb' }) {
  const { t } = useTranslation('articles');
  const value = t(`articles.${article.key}.cover`, { defaultValue: '' });
  const note = t(`articles.${article.key}.coverNote`, { defaultValue: '' });
  if (!value) return null;

  return (
    <div className={`ac ac--${article.coverTone || 'lime'} ac--${size}`} aria-hidden="true">
      <div className="ac-inner">
        <span className="ac-label">{t(`categories.${article.category}`)}</span>
        <span className="ac-body">
          {note && <span className="ac-note">{note}</span>}
          <span className="ac-value">{value}</span>
        </span>
      </div>
    </div>
  );
}

export default ArticleCover;

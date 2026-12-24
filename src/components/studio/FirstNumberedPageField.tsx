'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

interface FirstNumberedPageFieldProps {
  value: number;
  onChange: (page: number) => void;
}

/** Page Numbers option shared with the standalone tool's wording. */
export const FirstNumberedPageField: React.FC<FirstNumberedPageFieldProps> = ({ value, onChange }) => {
  const t = useTranslations('tools.pageNumbers');
  return (
    <div>
      <label htmlFor="studio-first-numbered-page" className="text-xs font-semibold text-[hsl(var(--color-foreground))] block mb-1">
        {t('firstNumberedPage')}
      </label>
      <input
        id="studio-first-numbered-page"
        type="number"
        min="1"
        value={value}
        onChange={(e) => onChange(Math.max(1, parseInt(e.target.value, 10) || 1))}
        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[hsl(var(--color-border))] bg-[hsl(var(--color-background))] text-[hsl(var(--color-foreground))]"
      />
      <p className="text-[11px] text-[hsl(var(--color-muted-foreground))] mt-1">{t('firstNumberedPageHint')}</p>
    </div>
  );
};

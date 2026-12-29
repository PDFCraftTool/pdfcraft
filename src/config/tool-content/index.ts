/**
 * Tool content exports for all languages
 * Requirements: 3.1 - Multi-language support
 */

export { toolContentEn } from './en';
export { toolContentJa } from './ja';
export { toolContentKo } from './ko';
export { toolContentEs } from './es';
export { toolContentFr } from './fr';
export { toolContentDe } from './de';
export { toolContentZh } from './zh';
export { toolContentZhTW } from './zh-TW';
export { toolContentPt } from './pt';
export { toolContentAr } from './ar';
export { toolContentHe } from './he';
export { toolContentIt } from './it';
export { toolContentId } from './id';
export { toolContentVn } from './vi';
export { toolContentPl } from './pl';
export { toolContentCs } from './cs';
export { toolContentHi } from './hi';
export { toolContentSv } from './sv';
export { toolContentBn } from './bn';

import { toolContentEn } from './en';
import { toolContentJa } from './ja';
import { toolContentKo } from './ko';
import { toolContentEs } from './es';
import { toolContentFr } from './fr';
import { toolContentDe } from './de';
import { toolContentZh } from './zh';
import { toolContentZhTW } from './zh-TW';
import { toolContentPt } from './pt';
import { toolContentAr } from './ar';
import { toolContentHe } from './he';
import { toolContentIt } from './it';
import { toolContentId } from './id';
import { toolContentVn } from './vi';
import { toolContentPl } from './pl';
import { toolContentCs } from './cs';
import { toolContentHi } from './hi';
import { toolContentSv } from './sv';
import { toolContentBn } from './bn';
import { ToolContent } from '@/types/tool';
import type { Locale } from '@/lib/i18n/config';

export type { Locale } from '@/lib/i18n/config';


/**
 * Get tool content for a specific locale
 * Falls back to English if translation not found
 * zh-TW falls back to zh (Simplified Chinese) content
 * ar falls back to en content for now
 */
export function getToolContent(locale: Locale, toolId: string): ToolContent | undefined {
  const contentMap: Record<Locale, Record<string, ToolContent>> = {
    en: toolContentEn,
    ja: toolContentJa,
    ko: toolContentKo,
    es: toolContentEs,
    fr: toolContentFr,
    de: toolContentDe,
    zh: toolContentZh,
    'zh-TW': toolContentZhTW,
    pt: toolContentPt,
    ar: toolContentAr,
    he: toolContentHe,
    it: toolContentIt,
    id: toolContentId,
    vi: toolContentVn,
    ro: toolContentEn, // Fallback to English for Romanian tool content for now
    pl: toolContentPl,
    cs: toolContentCs,
    hi: toolContentHi,
    sv: toolContentSv,
    bn: toolContentBn,
  };

  const localeContent = contentMap[locale];
  if (localeContent && localeContent[toolId]) {
    return localeContent[toolId];
  }

  // Fallback to English
  return toolContentEn[toolId];
}


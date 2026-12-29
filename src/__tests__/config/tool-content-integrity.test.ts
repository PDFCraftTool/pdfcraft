import { describe, expect, it } from 'vitest';
import { getAllTools } from '@/config/tools';
import { getToolContent, toolContentEn, toolContentPl, toolContentCs, toolContentHi, toolContentSv, toolContentBn } from '@/config/tool-content';

describe('tool content integrity', () => {
  it('provides fallback content for every configured tool to avoid 404 pages', () => {
    const missingTools = getAllTools()
      .map((tool) => tool.id)
      .filter((toolId) => !getToolContent('en', toolId));

    expect(missingTools).toEqual([]);
  });

  it('provides complete Polish tool content without English fallback', () => {
    const englishToolIds = Object.keys(toolContentEn);
    const configuredToolIds = getAllTools().map((tool) => tool.id);
    const missingTools = englishToolIds.filter((toolId) => !toolContentPl[toolId]);
    const missingConfiguredTools = configuredToolIds.filter((toolId) => !toolContentPl[toolId]);
    const fallbackTools = englishToolIds.filter(
      (toolId) => getToolContent('pl', toolId) !== toolContentPl[toolId]
    );

    expect(missingTools).toEqual([]);
    expect(missingConfiguredTools).toEqual([]);
    expect(Object.keys(toolContentPl).sort()).toEqual(englishToolIds.sort());
    expect(fallbackTools).toEqual([]);
    expect(getToolContent('pl', 'merge-pdf')?.title).toBe('Połącz PDF');
    expect(getToolContent('pl', 'split-pdf')?.title).toBe('Podziel PDF');
    expect(getToolContent('pl', 'compress-pdf')?.title).toBe('Kompresuj PDF');
  });

  it('provides complete Czech tool content without English fallback', () => {
    const englishToolIds = Object.keys(toolContentEn);
    const configuredToolIds = getAllTools().map((tool) => tool.id);
    const missingTools = englishToolIds.filter((toolId) => !toolContentCs[toolId]);
    const missingConfiguredTools = configuredToolIds.filter((toolId) => !toolContentCs[toolId]);
    const fallbackTools = englishToolIds.filter(
      (toolId) => getToolContent('cs', toolId) !== toolContentCs[toolId]
    );

    expect(missingTools).toEqual([]);
    expect(missingConfiguredTools).toEqual([]);
    expect(Object.keys(toolContentCs).sort()).toEqual(englishToolIds.sort());
    expect(fallbackTools).toEqual([]);
    expect(getToolContent('cs', 'merge-pdf')?.title).toBe('Spojit soubory do PDF');
    expect(getToolContent('cs', 'split-pdf')?.title).toBe('Rozdělit PDF');
    expect(getToolContent('cs', 'compress-pdf')?.title).toBe('Komprimovat PDF');
  });

  it('provides complete Hindi tool content without English fallback', () => {
    const englishToolIds = Object.keys(toolContentEn);
    const configuredToolIds = getAllTools().map((tool) => tool.id);
    const missingTools = englishToolIds.filter((toolId) => !toolContentHi[toolId]);
    const missingConfiguredTools = configuredToolIds.filter((toolId) => !toolContentHi[toolId]);
    const fallbackTools = englishToolIds.filter(
      (toolId) => getToolContent('hi', toolId) !== toolContentHi[toolId]
    );

    expect(missingTools).toEqual([]);
    expect(missingConfiguredTools).toEqual([]);
    expect(Object.keys(toolContentHi).sort()).toEqual(englishToolIds.sort());
    expect(fallbackTools).toEqual([]);
    expect(getToolContent('hi', 'merge-pdf')?.title).toBe('PDF मर्ज करें');
    expect(getToolContent('hi', 'split-pdf')?.title).toBe('PDF विभाजित करें');
    expect(getToolContent('hi', 'compress-pdf')?.title).toBe('PDF कंप्रेस करें');
  });

  it('provides complete Swedish tool content without English fallback', () => {
    const englishToolIds = Object.keys(toolContentEn);
    const configuredToolIds = getAllTools().map((tool) => tool.id);
    const missingTools = englishToolIds.filter((toolId) => !toolContentSv[toolId]);
    const missingConfiguredTools = configuredToolIds.filter((toolId) => !toolContentSv[toolId]);
    const fallbackTools = englishToolIds.filter(
      (toolId) => getToolContent('sv', toolId) !== toolContentSv[toolId]
    );

    expect(missingTools).toEqual([]);
    expect(missingConfiguredTools).toEqual([]);
    expect(Object.keys(toolContentSv).sort()).toEqual(englishToolIds.sort());
    expect(fallbackTools).toEqual([]);
    expect(getToolContent('sv', 'merge-pdf')?.title).toBe('Slå ihop PDF');
    expect(getToolContent('sv', 'split-pdf')?.title).toBe('Dela PDF');
    expect(getToolContent('sv', 'compress-pdf')?.title).toBe('Komprimera PDF');
  });

  it('provides a Bengali title and meta description for every tool', () => {
    // PDF N-up keeps its English name because the term has no common Bangla equivalent.
    const untranslated = Object.keys(toolContentEn).filter(
      (toolId) => toolContentBn[toolId]?.title === toolContentEn[toolId].title
    );

    expect(Object.keys(toolContentBn).sort()).toEqual(Object.keys(toolContentEn).sort());
    expect(untranslated).toEqual(['n-up-pdf']);
    for (const toolId of Object.keys(toolContentEn)) {
      expect(toolContentBn[toolId].metaDescription, toolId).toMatch(/[\u0980-\u09FF]/);
    }
    expect(getToolContent('bn', 'split-pdf')?.title).toBe('PDF বিভক্ত করুন');
  });

  it('provides complete Bengali tool pages without English fallback', () => {
    const bangla = /[\u0980-\u09FF]/;

    for (const toolId of Object.keys(toolContentEn)) {
      const en = toolContentEn[toolId];
      const bn = toolContentBn[toolId];

      expect(getToolContent('bn', toolId), toolId).toBe(bn);
      expect(bn.description, toolId).toMatch(bangla);
      expect(bn.keywords, toolId).toHaveLength(en.keywords.length);
      expect(bn.howToUse, toolId).toHaveLength(en.howToUse.length);
      expect(bn.useCases, toolId).toHaveLength(en.useCases.length);
      expect(bn.faq, toolId).toHaveLength(en.faq.length);
      for (const step of bn.howToUse) expect(step.description, toolId).toMatch(bangla);
      for (const useCase of bn.useCases) expect(useCase.description, toolId).toMatch(bangla);
      for (const item of bn.faq) {
        expect(item.question, toolId).toMatch(bangla);
        expect(item.answer, toolId).toMatch(bangla);
      }
    }
  });

  it('keeps Chinese tool titles localized instead of falling back to English slugs', () => {
    expect(getToolContent('zh', 'merge-pdf')?.title).toContain('合并');
    expect(getToolContent('zh', 'split-pdf')?.title).toBe('拆分PDF');
    expect(getToolContent('zh', 'compress-pdf')?.title).toBe('压缩PDF');
    expect(getToolContent('zh', 'edit-pdf')?.title).toBe('编辑PDF');
    expect(getToolContent('zh', 'organize-pdf')?.title).toBe('整理PDF');
    expect(getToolContent('zh', 'pdf-to-docx')?.title).toBe('PDF转Word');
  });
});

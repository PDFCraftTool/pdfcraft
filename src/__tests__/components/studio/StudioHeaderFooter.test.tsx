import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import React from 'react';
import { StudioToolDrawer } from '@/components/studio/StudioToolDrawer';

describe('Studio header and footer', () => {
  afterEach(cleanup);

  it('sends the text in the shape the processor reads', async () => {
    const onApply = vi.fn().mockResolvedValue(undefined);
    const { container } = render(
      <StudioToolDrawer
        toolId="header-footer"
        onClose={vi.fn()}
        onApply={onApply}
        onExport={vi.fn()}
        isApplying={false}
        locale="en"
      />
    );
    const inputs = container.querySelectorAll('form input[type="text"]');
    ['HL', 'HC', 'HR', 'FL', 'FC', 'FR'].forEach((value, i) => {
      fireEvent.change(inputs[i], { target: { value } });
    });
    fireEvent.click(screen.getByRole('button', { name: /apply/i }));
    await waitFor(() => expect(onApply).toHaveBeenCalled());
    expect(onApply.mock.calls[0][1]).toMatchObject({
      header: { left: 'HL', center: 'HC', right: 'HR' },
      footer: { left: 'FL', center: 'FC', right: 'FR' },
    });
  });
});

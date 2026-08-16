import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { I18nProvider } from '@/components/providers/I18nProvider';
import { Faq } from '@/components/sections/Faq';

function renderFaq() {
  return render(
    <I18nProvider>
      <Faq />
    </I18nProvider>,
  );
}

describe('Faq', () => {
  it('opens exactly one item at a time', () => {
    renderFaq();
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(1);
    const [first, second] = buttons;
    expect(first).toBeDefined();
    expect(second).toBeDefined();
    if (!first || !second) return;

    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(second).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes an open item when clicked again', () => {
    renderFaq();
    const [first] = screen.getAllByRole('button');
    expect(first).toBeDefined();
    if (!first) return;
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'false');
  });
});

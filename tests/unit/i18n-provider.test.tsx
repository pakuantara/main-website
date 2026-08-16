import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { I18nProvider, useI18n } from '@/components/providers/I18nProvider';

function Probe() {
  const { locale, t, toggleLocale } = useI18n();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="text">{t('hero.cta')}</span>
      <button onClick={toggleLocale}>toggle</button>
    </div>
  );
}

describe('I18nProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defaults to Indonesian', () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    );
    expect(screen.getByTestId('locale')).toHaveTextContent('id');
  });

  it('toggles locale and updates translated text', () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    );
    const before = screen.getByTestId('text').textContent;
    fireEvent.click(screen.getByText('toggle'));
    expect(screen.getByTestId('locale')).toHaveTextContent('en');
    expect(screen.getByTestId('text').textContent).not.toBe(before);
  });

  it('persists the chosen locale to localStorage', () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    );
    fireEvent.click(screen.getByText('toggle'));
    expect(window.localStorage.getItem('pakuantara-language')).toBe('en');
  });
});

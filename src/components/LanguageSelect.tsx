import type { ReactElement } from 'react';
import { LOCALES, LOCALE_NAMES, isLocale, type Locale, type Messages } from '../i18n';
import { Icon } from './Icon';

export interface LanguageSelectProps {
  readonly locale: Locale;
  readonly messages: Messages;
  readonly onLocaleChange: (locale: Locale) => void;
  readonly id?: string;
}

export function LanguageSelect({ locale, messages, onLocaleChange, id }: LanguageSelectProps): ReactElement {
  return (
    <div className="lang-select">
      <Icon name="globe" size={18} className="lang-select__globe" />
      <label className="sr-only" htmlFor={id ?? 'language-select'}>
        {messages.language.label}
      </label>
      <select
        id={id ?? 'language-select'}
        className="lang-select__control"
        value={locale}
        aria-label={messages.language.label}
        onChange={(event) => {
          const next = event.target.value;
          if (isLocale(next)) onLocaleChange(next);
        }}
      >
        {LOCALES.map((code) => (
          <option key={code} value={code} lang={code}>
            {LOCALE_NAMES[code]}
          </option>
        ))}
      </select>
      <span className="lang-select__chevron" aria-hidden="true">
        <Icon name="chevronRight" size={14} />
      </span>
    </div>
  );
}

import type { ReactElement } from 'react';
import type { Locale, Messages } from '../i18n';
import { BrandMark } from './BrandMark';
import { Icon } from './Icon';
import { LanguageSelect } from './LanguageSelect';

export type HeaderVariant = 'home' | 'test' | 'results';

export interface HeaderProps {
  readonly locale: Locale;
  readonly messages: Messages;
  readonly variant: HeaderVariant;
  readonly onLocaleChange: (locale: Locale) => void;
  readonly onDownload: () => void;
  /** When provided, the brand works as a link back to the home screen. */
  readonly onHome?: () => void;
}

export function Header({
  locale,
  messages,
  variant,
  onLocaleChange,
  onDownload,
  onHome,
}: HeaderProps): ReactElement {
  const brandContent = (
    <>
      <BrandMark size={38} />
      <span className="brand__text">
        <span className="brand__name">{messages.brand.name}</span>
        <span className="brand__tagline">{messages.brand.tagline}</span>
      </span>
    </>
  );

  return (
    <header className={`site-header site-header--${variant}`}>
      <div className="site-header__inner container">
        {onHome ? (
          <button type="button" className="brand brand--button" onClick={onHome} aria-label={`${messages.brand.name} — ${messages.common.backHome}`}>
            {brandContent}
          </button>
        ) : (
          <div className="brand">{brandContent}</div>
        )}
        <div className="site-header__actions">
          <LanguageSelect key={`${variant}-lang`} locale={locale} messages={messages} onLocaleChange={onLocaleChange} />
          <button type="button" className="btn btn--download" onClick={onDownload}>
            <Icon name="download" size={18} />
            <span>{messages.common.download}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

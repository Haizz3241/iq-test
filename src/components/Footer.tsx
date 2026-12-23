import type { ReactElement } from 'react';
import type { Messages } from '../i18n';
import { BrandMark } from './BrandMark';
import { Icon } from './Icon';

export interface FooterProps {
  readonly messages: Messages;
  readonly onOpenMethod: () => void;
}

export function Footer({ messages, onOpenMethod }: FooterProps): ReactElement {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <div className="site-footer__logo">
            <BrandMark size={34} />
            <span>{messages.brand.name}</span>
          </div>
          <p>{messages.footer.disclaimer}</p>
        </div>
        <div className="site-footer__meta">
          <button type="button" className="link-button link-button--light" onClick={onOpenMethod}>
            <Icon name="info" size={16} />
            {messages.footer.method}
          </button>
          <p>{messages.footer.privacy}</p>
          <p className="site-footer__copy">© 2026 IQ Test</p>
        </div>
      </div>
    </footer>
  );
}

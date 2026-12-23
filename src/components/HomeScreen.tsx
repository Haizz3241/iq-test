import type { ReactElement } from 'react';
import { CATEGORY_IDS, type FigureSpec } from '../data/questions';
import type { Locale, Messages } from '../i18n';
import { Footer } from './Footer';
import { Header } from './Header';
import { Icon } from './Icon';
import { MatrixBoard } from './PuzzleVisual';

const PREVIEW_CELLS: readonly (FigureSpec | null)[] = [
  { shape: 'circle', fill: 'solid', rotation: 0, pips: 0 },
  { shape: 'square', fill: 'outline', rotation: 0, pips: 0 },
  { shape: 'triangle', fill: 'stripe', rotation: 0, pips: 0 },
  { shape: 'square', fill: 'outline', rotation: 0, pips: 0 },
  { shape: 'triangle', fill: 'stripe', rotation: 0, pips: 0 },
  { shape: 'circle', fill: 'solid', rotation: 0, pips: 0 },
  { shape: 'triangle', fill: 'stripe', rotation: 0, pips: 0 },
  { shape: 'circle', fill: 'solid', rotation: 0, pips: 0 },
  null,
];

export interface HomeScreenProps {
  readonly locale: Locale;
  readonly messages: Messages;
  readonly hasActiveSession: boolean;
  readonly hasLastResult: boolean;
  readonly onStart: () => void;
  readonly onOpenResult: () => void;
  readonly onOpenDownload: () => void;
  readonly onOpenMethod: () => void;
  readonly onLocaleChange: (locale: Locale) => void;
}

export function HomeScreen({
  locale,
  messages,
  hasActiveSession,
  hasLastResult,
  onStart,
  onOpenResult,
  onOpenDownload,
  onOpenMethod,
  onLocaleChange,
}: HomeScreenProps): ReactElement {
  const t = messages;
  const scrollToSection = (id: string): void => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const primaryLabel = hasActiveSession ? t.home.resumeCta : t.home.primaryCta;

  return (
    <div className="page home-page">
      <Header
        locale={locale}
        messages={t}
        variant="home"
        onLocaleChange={onLocaleChange}
        onDownload={onOpenDownload}
      />

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__content">
              <p className="eyebrow hero__eyebrow">
                <span className="hero__eyebrow-dot" aria-hidden="true" />
                {t.home.eyebrow}
              </p>
              <h1 className="hero__title" id="hero-title">
                <span>{t.home.titleTop}</span>
                <span className="hero__title-accent">
                  {t.home.titleAccent}
                  <svg className="hero__underline" viewBox="0 0 320 18" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 12C74 4 180 3 316 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
                <span>{t.home.titleBottom}</span>
              </h1>
              <p className="hero__lead">{t.home.lead}</p>

              {hasActiveSession && (
                <div className="inline-card inline-card--resume">
                  <span className="inline-card__icon">
                    <Icon name="clock" size={22} />
                  </span>
                  <div>
                    <strong>{t.home.resumeTitle}</strong>
                    <p>{t.home.resumeBody}</p>
                  </div>
                </div>
              )}

              <div className="hero__actions">
                <button type="button" className="btn btn--primary btn--lg" onClick={onStart}>
                  {primaryLabel}
                  <Icon name="arrowRight" size={20} className="icon-directional" />
                </button>
                <button type="button" className="btn btn--ghost btn--lg" onClick={() => scrollToSection('come-funziona')}>
                  {t.home.secondaryCta}
                </button>
              </div>

              <ul className="hero__trust" aria-label={t.home.methodEyebrow}>
                {[t.home.trustNoSignup, t.home.trustOriginal, t.home.trustTransparent].map((item) => (
                  <li key={item}>
                    <span className="trust-check" aria-hidden="true">
                      <Icon name="check" size={13} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {hasLastResult && !hasActiveSession && (
                <div className="inline-card inline-card--result">
                  <div>
                    <strong>{t.home.lastResultTitle}</strong>
                    <p>{t.home.lastResultBody}</p>
                  </div>
                  <button type="button" className="btn btn--soft btn--sm" onClick={onOpenResult}>
                    {t.home.lastResultCta}
                    <Icon name="arrowRight" size={16} className="icon-directional" />
                  </button>
                </div>
              )}
            </div>

            <div className="hero__art">
              <div className="hero-art__backdrop" aria-hidden="true" />
              <div className="hero-art__chip">
                <Icon name="sparkles" size={16} />
                {t.home.trustOriginal}
              </div>
              <div className="hero-art__matrix">
                <div className="hero-art__bar">
                  <span className="hero-art__label">{t.home.previewEyebrow}</span>
                  <span className="hero-art__dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <MatrixBoard cells={PREVIEW_CELLS} alt={t.test.diagramAlts.matrix} />
                <p className="hero-art__caption">{t.home.previewCaption}</p>
              </div>
              <div className="hero-art__formula">
                <span className="hero-art__formula-label">{t.home.methodEyebrow}</span>
                <strong>IQ = 100 + 15θ</strong>
                <span className="hero-art__formula-note">{t.results.scaleNote}</span>
              </div>
            </div>
          </div>

          <div className="container">
            <dl className="stats-band">
              {t.home.stats.map((stat) => (
                <div className="stats-band__item" key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section areas-section" id="aree" aria-labelledby="areas-title">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">{t.home.areasEyebrow}</p>
              <h2 id="areas-title">{t.home.areasTitle}</h2>
              <p className="section-heading__lead">{t.home.areasLead}</p>
            </div>
            <div className="areas-grid">
              {CATEGORY_IDS.map((category, index) => (
                <article className={`area-card area-card--${category}`} key={category}>
                  <div className="area-card__top">
                    <span className="area-card__icon" aria-hidden="true">
                      <Icon name={category} size={24} />
                    </span>
                    <span className="area-card__index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{t.home.categories[category].name}</h3>
                  <p>{t.home.categories[category].description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section method-section" id="metodo" aria-labelledby="method-title">
          <div className="container method-section__grid">
            <div className="method-section__intro">
              <p className="eyebrow eyebrow--light">{t.home.methodEyebrow}</p>
              <h2 id="method-title">{t.home.methodTitle}</h2>
              <p>{t.home.methodLead}</p>
              <button type="button" className="btn btn--light" onClick={onOpenMethod}>
                <Icon name="info" size={18} />
                {t.home.methodMore}
              </button>
            </div>
            <ol className="method-points">
              {t.home.methodPoints.map((point, index) => (
                <li className="method-point" key={point.title}>
                  <span className="method-point__num">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{point.title}</h3>
                    <p>{point.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section how-section" id="come-funziona" aria-labelledby="how-title">
          <div className="container">
            <div className="section-heading section-heading--center">
              <p className="eyebrow">{t.home.howEyebrow}</p>
              <h2 id="how-title">{t.home.howTitle}</h2>
            </div>
            <ol className="how-steps">
              {t.home.steps.map((step, index) => (
                <li className="how-step" key={step.title}>
                  <span className="how-step__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="how-section__cta">
              <button type="button" className="btn btn--primary btn--lg" onClick={onStart}>
                {primaryLabel}
                <Icon name="arrowRight" size={20} className="icon-directional" />
              </button>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq" aria-labelledby="faq-title">
          <div className="container faq-grid">
            <div className="faq-intro">
              <p className="eyebrow">{t.home.faqEyebrow}</p>
              <h2 id="faq-title">{t.home.faqTitle}</h2>
              <div className="faq-intro__mark" aria-hidden="true">
                <Icon name="sparkles" size={26} />
              </div>
            </div>
            <div className="faq-list">
              {t.home.faq.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary>
                    <span>{item.q}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      <Icon name="plus" size={18} />
                    </span>
                  </summary>
                  <div className="faq-item__answer">
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="final-title">
          <div className="container final-cta__inner">
            <div>
              <h2 id="final-title">{t.home.finalTitle}</h2>
              <p>{t.home.finalBody}</p>
            </div>
            <button type="button" className="btn btn--ink btn--lg" onClick={onStart}>
              {hasActiveSession ? t.home.resumeCta : t.home.finalCta}
              <Icon name="arrowRight" size={20} className="icon-directional" />
            </button>
          </div>
        </section>
      </main>

      <Footer messages={t} onOpenMethod={onOpenMethod} />
    </div>
  );
}

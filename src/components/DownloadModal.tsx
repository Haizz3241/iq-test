import { useState, type ReactElement } from 'react';
import type { InstallPromptState } from '../hooks/useInstallPrompt';
import { currentDevicePlatform, type DevicePlatform } from '../hooks/useInstallPrompt';
import type { Messages } from '../i18n';
import { Icon } from './Icon';
import { Modal } from './Modal';

export interface DownloadModalProps {
  readonly messages: Messages;
  readonly hasReport: boolean;
  readonly install: InstallPromptState;
  readonly onClose: () => void;
  readonly onJson: () => void;
  readonly onPng: () => Promise<void>;
  readonly onPrint: () => void;
}

interface PlatformCopy {
  readonly title: string;
  readonly steps: readonly string[];
}

function platformCopy(platform: DevicePlatform, t: Messages): PlatformCopy {
  if (platform === 'ios') return { title: t.download.iosTitle, steps: t.download.iosSteps };
  if (platform === 'android') return { title: t.download.androidTitle, steps: t.download.androidSteps };
  return { title: t.download.desktopTitle, steps: t.download.desktopSteps };
}

function StepsCard({ copy }: { readonly copy: PlatformCopy }): ReactElement {
  return (
    <div className="steps-card">
      <h4>{copy.title}</h4>
      <ol>
        {copy.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}

export function DownloadModal({
  messages: t,
  hasReport,
  install,
  onClose,
  onJson,
  onPng,
  onPrint,
}: DownloadModalProps): ReactElement {
  const [platform] = useState<DevicePlatform>(() => currentDevicePlatform());
  const [accepted, setAccepted] = useState(false);
  const [installBusy, setInstallBusy] = useState(false);
  const [pngBusy, setPngBusy] = useState(false);
  const primary = platformCopy(platform, t);
  const otherPlatforms: readonly DevicePlatform[] = (['ios', 'android', 'desktop'] as const).filter(
    (candidate) => candidate !== platform,
  );
  const installed = install.isInstalled || accepted;

  const handleInstall = async (): Promise<void> => {
    if (!install.canPrompt || installBusy) return;
    setInstallBusy(true);
    try {
      const outcome = await install.promptInstall();
      if (outcome === 'accepted') setAccepted(true);
    } finally {
      setInstallBusy(false);
    }
  };

  const handleJson = (): void => {
    onJson();
    onClose();
  };

  const handlePng = async (): Promise<void> => {
    if (pngBusy) return;
    setPngBusy(true);
    try {
      await onPng();
      onClose();
    } finally {
      setPngBusy(false);
    }
  };

  const handlePrint = (): void => {
    onClose();
    onPrint();
  };

  return (
    <Modal
      title={t.download.title}
      eyebrow={t.brand.name}
      closeLabel={t.common.close}
      onClose={onClose}
      size="lg"
      className="download-modal"
    >
      <p className="modal-lead">{t.download.subtitle}</p>

      <section className="download-section" aria-labelledby="install-title">
        <div className="install-hero">
          <span className="install-hero__icon" aria-hidden="true">
            <Icon name="install" size={30} />
          </span>
          <div className="install-hero__body">
            <h3 id="install-title">{t.download.installTitle}</h3>
            <p>{t.download.installBody}</p>
          </div>
          {install.canPrompt && !installed && (
            <button type="button" className="btn btn--primary install-hero__cta" onClick={() => void handleInstall()} disabled={installBusy}>
              <Icon name="download" size={18} />
              {t.download.installCta}
            </button>
          )}
        </div>

        {installed && (
          <p className="status-banner status-banner--success" role="status">
            <Icon name="check" size={18} />
            {t.download.installed}
          </p>
        )}

        <div className="install-guide">
          <StepsCard copy={primary} />
        </div>

        <details className="more-devices">
          <summary>
            <span>{t.download.otherTitle}</span>
            <span className="more-devices__plus" aria-hidden="true">
              <Icon name="plus" size={16} />
            </span>
          </summary>
          <div className="more-devices__body">
            {otherPlatforms.map((candidate) => (
              <StepsCard key={candidate} copy={platformCopy(candidate, t)} />
            ))}
            <p className="more-devices__note">{t.download.otherBody}</p>
          </div>
        </details>
      </section>

      <section className="download-section download-section--report" aria-labelledby="report-download-title">
        <div className="download-section__head">
          <div>
            <h3 id="report-download-title">{t.download.reportTitle}</h3>
            <p>{hasReport ? t.download.reportBody : t.download.noReport}</p>
          </div>
        </div>
        {hasReport && (
          <div className="download-report-actions">
            <button type="button" className="btn btn--outline btn--sm" onClick={handleJson}>
              <Icon name="fileJson" size={18} />
              {t.download.reportJson}
            </button>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => void handlePng()} disabled={pngBusy}>
              <Icon name="image" size={18} />
              {t.download.reportPng}
            </button>
            <button type="button" className="btn btn--outline btn--sm" onClick={handlePrint}>
              <Icon name="printer" size={18} />
              {t.download.reportPrint}
            </button>
          </div>
        )}
        <p className="download-footnote">
          <Icon name="shield" size={15} />
          {t.footer.privacy}
        </p>
      </section>
    </Modal>
  );
}

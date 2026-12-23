import type { ReactElement } from 'react';
import type { Messages } from '../i18n';
import { Icon } from './Icon';
import { Modal } from './Modal';

export interface MethodModalProps {
  readonly messages: Messages;
  readonly onClose: () => void;
}

export function MethodModal({ messages: t, onClose }: MethodModalProps): ReactElement {
  return (
    <Modal
      title={t.home.methodModalTitle}
      eyebrow={t.home.methodEyebrow}
      closeLabel={t.common.close}
      onClose={onClose}
      size="md"
      className="method-modal"
    >
      <p className="modal-lead">{t.home.methodModalLead}</p>
      <ol className="method-modal__steps">
        {t.home.methodModalSteps.map((step, index) => (
          <li key={step}>
            <span className="method-modal__num" aria-hidden="true">
              {index + 1}
            </span>
            <p>{step}</p>
          </li>
        ))}
      </ol>
      <div className="method-modal__note">
        <Icon name="shield" size={20} />
        <p>{t.home.methodModalNote}</p>
      </div>
      <div className="confirm-actions">
        <button type="button" className="btn btn--primary" onClick={onClose}>
          {t.home.methodModalClose}
        </button>
      </div>
    </Modal>
  );
}

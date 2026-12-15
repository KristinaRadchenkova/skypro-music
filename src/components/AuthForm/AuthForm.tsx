import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './AuthForm.module.css';

interface AuthFormProps {
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  isSubmitting: boolean;
  submitLabel: string;
  submittingLabel: string;
  buttonClassName: string;
  children: ReactNode;
  footer?: ReactNode;
}

export default function AuthForm({
  onSubmit,
  isSubmitting,
  submitLabel,
  submittingLabel,
  buttonClassName,
  children,
  footer,
}: AuthFormProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.containerEnter}>
        <div className={styles.modal__block}>
          <form className={styles.modal__form} onSubmit={onSubmit} noValidate>
            <Link href="/">
              <div className={styles.modal__logo}>
                <Image
                  src="/img/logo_modal.png"
                  alt="logo"
                  width={140}
                  height={21}
                />
              </div>
            </Link>
            {children}
            <button
              type="submit"
              className={buttonClassName}
              disabled={isSubmitting}
            >
              {isSubmitting ? submittingLabel : submitLabel}
            </button>
            {footer}
          </form>
        </div>
      </div>
    </div>
  );
}

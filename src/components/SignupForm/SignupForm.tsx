import styles from './SignupForm.module.css';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { signup } from '@/api/auth';

const EMPTY_FIELDS = 'Заполните почту и оба поля пароля';
const PASSWORD_MISMATCH = 'Пароли не совпадают';
const DEFAULT_ERROR = 'Не удалось зарегистрироваться. Попробуйте позже.';

export default function SignupForm() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password || !repeatPassword) {
      setError(EMPTY_FIELDS);
      return;
    }

    if (password !== repeatPassword) {
      setError(PASSWORD_MISMATCH);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await signup({
        email: email.trim(),
        password,
        username: email.trim().split('@')[0],
      });
      setIsSubmitting(false);
      await router.push('/signin');
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error ? requestError.message : DEFAULT_ERROR,
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.containerEnter}>
        <div className={styles.modal__block}>
          <form
            className={styles.modal__form}
            onSubmit={handleSubmit}
            noValidate
          >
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
            <input
              className={styles.modal__input}
              type="email"
              name="email"
              placeholder="Почта"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
            <input
              className={styles.modal__input}
              type="password"
              name="password"
              placeholder="Пароль"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
            />
            <input
              className={styles.modal__input}
              type="password"
              name="repeatPassword"
              placeholder="Повторите пароль"
              value={repeatPassword}
              onChange={(event) => setRepeatPassword(event.target.value)}
              autoComplete="new-password"
            />
            {error && (
              <div className={styles.errorContainer} role="alert">
                {error}
              </div>
            )}
            <button
              type="submit"
              className={styles.modal__btnSignupEnt}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Регистрируем…' : 'Зарегистрироваться'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

import styles from './SigninForm.module.css';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import Image from 'next/image';
import Link from 'next/link';
import { getTokens, login } from '@/api/auth';
import { saveSession } from '@/api/storage';
import { setAuth } from '@/store/authSlice';
import type { AppDispatch } from '@/store/store';

const EMPTY_FIELDS = 'Введите почту и пароль';
const DEFAULT_ERROR = 'Не удалось войти. Попробуйте позже.';

export default function SigninForm() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError(EMPTY_FIELDS);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const user = await login({ email, password });
      const tokens = await getTokens({ email, password });

      saveSession(tokens, user);
      dispatch(setAuth({ user, tokens }));
      setIsSubmitting(false);
      await router.push('/');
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
              className={`${styles.modal__input} ${styles.login}`}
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
              autoComplete="current-password"
            />
            {error && (
              <div className={styles.errorContainer} role="alert">
                {error}
              </div>
            )}
            <button
              type="submit"
              className={styles.modal__btnEnter}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Входим…' : 'Войти'}
            </button>
            <Link href="/signup" className={styles.modal__btnSignup}>
              Зарегистрироваться
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}

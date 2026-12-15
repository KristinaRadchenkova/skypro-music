import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import Link from 'next/link';
import AuthForm from '../AuthForm/AuthForm';
import formStyles from '../AuthForm/AuthForm.module.css';
import ownStyles from './SigninForm.module.css';
import { getTokens, login } from '@/api/auth';
import { saveSession } from '@/api/storage';
import { setAuth } from '@/store/authSlice';
import { notifyError } from '@/notifications/toast';
import { describeError } from '@/utils/describeError';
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
      const message = describeError(requestError, DEFAULT_ERROR);

      setError(message);
      notifyError(message);
      setIsSubmitting(false);
    }
  };

  return (
    <AuthForm
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel="Войти"
      submittingLabel="Входим…"
      buttonClassName={ownStyles.submit}
      footer={
        <Link href="/signup" className={ownStyles.footerLink}>
          Зарегистрироваться
        </Link>
      }
    >
      <input
        className={formStyles.modal__input}
        type="email"
        name="email"
        placeholder="Почта"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        autoComplete="email"
      />
      <input
        className={formStyles.modal__input}
        type="password"
        name="password"
        placeholder="Пароль"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        autoComplete="current-password"
      />
      {error && (
        <div className={formStyles.modal__error} role="alert">
          {error}
        </div>
      )}
    </AuthForm>
  );
}

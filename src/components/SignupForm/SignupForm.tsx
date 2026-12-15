import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/router';
import AuthForm from '../AuthForm/AuthForm';
import formStyles from '../AuthForm/AuthForm.module.css';
import ownStyles from './SignupForm.module.css';
import { signup } from '@/api/auth';
import { notifyError, notifySuccess } from '@/notifications/toast';
import { describeError } from '@/utils/describeError';

const EMPTY_FIELDS = 'Заполните почту и оба поля пароля';
const PASSWORD_MISMATCH = 'Пароли не совпадают';
const DEFAULT_ERROR = 'Не удалось зарегистрироваться. Попробуйте позже.';
const SUCCESS = 'Аккаунт создан. Войдите с новыми данными.';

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
      notifySuccess(SUCCESS);
      setIsSubmitting(false);
      await router.push('/signin');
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
      submitLabel="Зарегистрироваться"
      submittingLabel="Регистрируем…"
      buttonClassName={ownStyles.submit}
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
        autoComplete="new-password"
      />
      <input
        className={formStyles.modal__input}
        type="password"
        name="repeatPassword"
        placeholder="Повторите пароль"
        value={repeatPassword}
        onChange={(event) => setRepeatPassword(event.target.value)}
        autoComplete="new-password"
      />
      {error && (
        <div className={formStyles.modal__error} role="alert">
          {error}
        </div>
      )}
    </AuthForm>
  );
}

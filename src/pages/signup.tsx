import Head from 'next/head';
import SignupForm from '@/components/SignupForm/SignupForm';

export default function SignupPage() {
  return (
    <>
      <Head>
        <title>SkyPro Music — Регистрация</title>
      </Head>
      <SignupForm />
    </>
  );
}

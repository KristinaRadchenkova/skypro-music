import Head from 'next/head';
import SigninForm from '@/components/SigninForm/SigninForm';

export default function SigninPage() {
  return (
    <>
      <Head>
        <title>SkyPro Music — Вход</title>
      </Head>
      <SigninForm />
    </>
  );
}

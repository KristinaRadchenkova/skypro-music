import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { Provider, useDispatch } from 'react-redux';
import { store } from '@/store/store';
import type { AppDispatch } from '@/store/store';
import AudioPlayer from '@/components/AudioPlayer/AudioPlayer';
import { setAuth } from '@/store/authSlice';
import { loadSession } from '@/api/storage';
import { useEffect } from 'react';

type AppContentProps = Pick<AppProps, 'Component' | 'pageProps'>;

function AppContent({ Component, pageProps }: AppContentProps) {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const { tokens, user } = loadSession();

    if (tokens && user) {
      dispatch(setAuth({ user, tokens }));
    }
  }, [dispatch]);

  return (
    <>
      <AudioPlayer />
      <Component {...pageProps} />
    </>
  );
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <AppContent Component={Component} pageProps={pageProps} />
    </Provider>
  );
}

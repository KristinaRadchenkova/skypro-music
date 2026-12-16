import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { store } from '@/store/store';
import type { AppDispatch, RootState } from '@/store/store';
import AudioPlayer from '@/components/AudioPlayer/AudioPlayer';
import Notifications from '@/components/Notifications/Notifications';
import { markRestored, setAuth, updateTokens } from '@/store/authSlice';
import { clearFavorites, loadFavorites } from '@/store/favoritesSlice';
import { loadSession } from '@/api/storage';
import { setTokensListener } from '@/api/withReAuth';

type AppContentProps = Pick<AppProps, 'Component' | 'pageProps'>;

function AppContent({ Component, pageProps }: AppContentProps) {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    const { tokens, user: storedUser } = loadSession();

    if (tokens && storedUser) {
      dispatch(setAuth({ user: storedUser, tokens }));
    }

    dispatch(markRestored());
  }, [dispatch]);

  useEffect(() => {
    setTokensListener((access, refresh) =>
      dispatch(updateTokens({ access, refresh })),
    );

    return () => setTokensListener(null);
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      void dispatch(loadFavorites());
      return;
    }

    dispatch(clearFavorites());
  }, [dispatch, user]);

  return (
    <>
      {user && <AudioPlayer />}
      <Notifications />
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

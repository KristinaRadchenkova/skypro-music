import { useCallback } from 'react';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '@/store/store';
import { clearAuth } from '@/store/authSlice';
import { clearFavorites } from '@/store/favoritesSlice';
import { clearSession } from '@/api/storage';

export function useLogout(): () => Promise<void> {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  return useCallback(async () => {
    const shouldGoHome = router.pathname === '/favorites';

    clearSession();

    if (shouldGoHome) await router.push('/');

    dispatch(clearAuth());
    dispatch(clearFavorites());

    if (!shouldGoHome) await router.push('/signin');
  }, [dispatch, router]);
}

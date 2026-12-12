import Head from 'next/head';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout/Layout';
import SelectionBlock from '@/components/SelectionBlock/SelectionBlock';
import { getSelection, getTracks } from '@/api/catalog';
import type { Track } from '@/types';

const LOAD_ERROR = 'Не удалось загрузить подборку. Попробуйте позже.';

export default function SelectionPage() {
  const router = useRouter();
  const { id } = router.query;

  const [title, setTitle] = useState('Подборка');
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!router.isReady || typeof id !== 'string') return;

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    Promise.all([getSelection(id), getTracks()])
      .then(([selection, allTracks]) => {
        if (cancelled) return;

        const tracksById = new Map(
          allTracks.map((track) => [track._id, track]),
        );
        const selectionTracks = selection.items
          .map((trackId) => tracksById.get(trackId))
          .filter((track): track is Track => Boolean(track));

        setTitle(selection.name);
        setTracks(selectionTracks);
      })
      .catch((requestError: unknown) => {
        if (cancelled) return;
        setError(
          requestError instanceof Error ? requestError.message : LOAD_ERROR,
        );
        setTracks([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, router.isReady]);

  return (
    <>
      <Head>
        <title>{title} — SkyPro Music</title>
      </Head>
      <Layout>
        <SelectionBlock
          title={title}
          tracks={tracks}
          isLoading={isLoading}
          error={error}
        />
      </Layout>
    </>
  );
}

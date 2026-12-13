import Head from 'next/head';
import { useEffect, useState } from 'react';
import Layout from '@/components/Layout/Layout';
import Centerblock from '@/components/Centerblock/Centerblock';
import { getTracks } from '@/api/catalog';
import type { Track } from '@/types';

const LOAD_ERROR = 'Не удалось загрузить треки. Попробуйте позже.';

export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getTracks()
      .then((data) => {
        if (!cancelled) setTracks(data);
      })
      .catch((requestError: unknown) => {
        if (cancelled) return;
        setError(
          requestError instanceof Error ? requestError.message : LOAD_ERROR,
        );
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <Head>
        <title>SkyPro Music</title>
        <meta name="description" content="Музыкальный пленэр" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <Layout>
        <Centerblock tracks={tracks} isLoading={isLoading} error={error} />
      </Layout>
    </>
  );
}

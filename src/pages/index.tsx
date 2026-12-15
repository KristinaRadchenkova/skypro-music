import Head from 'next/head';
import { useCallback } from 'react';
import Layout from '@/components/Layout/Layout';
import Centerblock from '@/components/Centerblock/Centerblock';
import { getTracks } from '@/api/catalog';
import { useRemoteData } from '@/hooks/useRemoteData';

const LOAD_ERROR = 'Не удалось загрузить треки. Попробуйте позже.';

export default function Home() {
  const load = useCallback(() => getTracks(), []);
  const { data, isLoading, error } = useRemoteData(load, LOAD_ERROR);

  return (
    <>
      <Head>
        <title>SkyPro Music</title>
        <meta name="description" content="Музыкальный пленэр" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <Layout>
        <Centerblock tracks={data ?? []} isLoading={isLoading} error={error} />
      </Layout>
    </>
  );
}

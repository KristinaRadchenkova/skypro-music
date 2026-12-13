import Head from 'next/head';
import Layout from '@/components/Layout/Layout';
import FavoritesBlock from '@/components/FavoritesBlock/FavoritesBlock';

export default function FavoritesPage() {
  return (
    <>
      <Head>
        <title>Мои треки — SkyPro Music</title>
        <meta
          name="description"
          content="Треки, которые вы добавили в избранное"
        />
      </Head>
      <Layout>
        <FavoritesBlock />
      </Layout>
    </>
  );
}

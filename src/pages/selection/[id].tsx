import Head from 'next/head';
import { useCallback } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout/Layout';
import SelectionBlock from '@/components/SelectionBlock/SelectionBlock';
import { getSelection, getTracks } from '@/api/catalog';
import { useRemoteData } from '@/hooks/useRemoteData';
import type { Selection, Track } from '@/types';

const LOAD_ERROR = 'Не удалось загрузить подборку. Попробуйте позже.';
const DEFAULT_TITLE = 'Подборка';

interface SelectionData {
  selection: Selection;
  tracks: Track[];
}

function joinSelectionTracks(
  selection: Selection,
  allTracks: Track[],
): Track[] {
  const tracksById = new Map(allTracks.map((track) => [track._id, track]));

  return selection.items
    .map((trackId) => tracksById.get(trackId))
    .filter((track): track is Track => Boolean(track));
}

export default function SelectionPage() {
  const router = useRouter();
  const { id } = router.query;
  const isReady = router.isReady && typeof id === 'string';

  const load = useCallback(async (): Promise<SelectionData> => {
    if (typeof id !== 'string') throw new Error(LOAD_ERROR);

    const [selection, allTracks] = await Promise.all([
      getSelection(id),
      getTracks(),
    ]);

    return { selection, tracks: joinSelectionTracks(selection, allTracks) };
  }, [id]);

  const { data, isLoading, error } = useRemoteData(load, LOAD_ERROR, isReady);
  const title = data?.selection.name ?? DEFAULT_TITLE;

  return (
    <>
      <Head>
        <title>{title} — SkyPro Music</title>
      </Head>
      <Layout>
        <SelectionBlock
          title={title}
          tracks={data?.tracks ?? []}
          isLoading={!isReady || isLoading}
          error={error}
        />
      </Layout>
    </>
  );
}

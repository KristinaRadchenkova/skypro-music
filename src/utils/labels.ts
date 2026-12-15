export function getFavoriteLabel(isFavorite: boolean): string {
  return isFavorite ? 'Убрать трек из избранного' : 'Добавить трек в избранное';
}

export function getPlayLabel(isPlaying: boolean): string {
  return isPlaying ? 'Пауза' : 'Играть';
}

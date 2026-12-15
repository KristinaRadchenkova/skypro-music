type Listener = (analyser: AnalyserNode | null) => void;

let analyser: AnalyserNode | null = null;
const listeners = new Set<Listener>();

export function setSpectrumAnalyser(next: AnalyserNode | null): void {
  analyser = next;
  listeners.forEach((listener) => listener(next));
}

export function getSpectrumAnalyser(): AnalyserNode | null {
  return analyser;
}

export function subscribeSpectrum(listener: Listener): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

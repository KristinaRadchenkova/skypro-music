export interface AnalyserGraph {
  context: AudioContext;
  analyser: AnalyserNode;
}

export const FFT_SIZE = 2048;

const graphs = new WeakMap<HTMLAudioElement, AnalyserGraph>();

function createGraph(audio: HTMLAudioElement): AnalyserGraph {
  const context = new AudioContext();
  const analyser = context.createAnalyser();

  analyser.fftSize = FFT_SIZE;
  analyser.smoothingTimeConstant = 0.78;
  analyser.minDecibels = -95;
  analyser.maxDecibels = -12;

  const source = context.createMediaElementSource(audio);

  source.connect(analyser);
  analyser.connect(context.destination);

  return { context, analyser };
}

export function getAnalyserGraph(audio: HTMLAudioElement): AnalyserGraph {
  const cached = graphs.get(audio);

  if (cached) return cached;

  const graph = createGraph(audio);

  graphs.set(audio, graph);

  return graph;
}

export async function resumeAnalyser(graph: AnalyserGraph): Promise<void> {
  if (graph.context.state === 'running') return;

  await graph.context.resume();
}

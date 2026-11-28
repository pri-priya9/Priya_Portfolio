type Events = {
  "intro:done": undefined;
  "section:change": string;
  "mascot:poke": undefined;
};
type Handler<K extends keyof Events> = (payload: Events[K]) => void;

const map = new Map<keyof Events, Set<Handler<keyof Events>>>();
let introDone = false;

export const bus = {
  on<K extends keyof Events>(type: K, fn: Handler<K>): () => void {
    const set = map.get(type) ?? new Set();
    set.add(fn as Handler<keyof Events>);
    map.set(type, set);
    return () => set.delete(fn as Handler<keyof Events>);
  },
  emit<K extends keyof Events>(type: K, payload: Events[K]): void {
    if (type === "intro:done") introDone = true;
    map.get(type)?.forEach((fn) => fn(payload));
  },
  /** Runs fn now if the intro has finished, or once it does. */
  afterIntro(fn: () => void): () => void {
    if (introDone) {
      fn();
      return () => undefined;
    }
    return bus.on("intro:done", fn);
  },
};

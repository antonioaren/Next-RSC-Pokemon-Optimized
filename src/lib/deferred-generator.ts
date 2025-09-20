export interface DeferredChunk<T> {
  values: T;
  done: boolean;
}

export interface Deferred<T> {
  next: (chunk: DeferredChunk<T>) => void;
  generator: () => AsyncGenerator<DeferredChunk<T>, void, unknown>;
}

export function createDeferred<T>(): Deferred<T> {
  const queue: DeferredChunk<T>[] = [];
  let pendingResolver: ((chunk: DeferredChunk<T>) => void) | null = null;
  let isCompleted = false;

  function next(chunk: DeferredChunk<T>) {
    if (isCompleted) return;
    if (pendingResolver) {
      const resolve = pendingResolver;
      pendingResolver = null;
      resolve(chunk);
    } else {
      queue.push(chunk);
    }
    if (chunk.done) {
      isCompleted = true;
    }
  }

  async function* generator(): AsyncGenerator<DeferredChunk<T>, void, unknown> {
    while (true) {
      if (queue.length === 0) {
        const nextChunk = await new Promise<DeferredChunk<T>>((resolve) => {
          pendingResolver = resolve;
        });
        queue.push(nextChunk);
      }

      const chunk = queue.shift() as DeferredChunk<T>;
      yield chunk;
      if (chunk.done) return;
    }
  }

  return { next, generator };
}



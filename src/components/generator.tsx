import { Suspense, type ReactNode } from "react";

type AsyncGeneratorFn<P> = (
  props: P
) => AsyncGenerator<ReactNode, ReactNode | void, unknown>;

async function RenderNext({
  iter,
}: {
  iter: AsyncGenerator<ReactNode, ReactNode | void, unknown>;
}) {
  const { value, done } = await iter.next();
  if (done) {
    return (value as ReactNode) ?? null;
  }
  return (
    <Suspense fallback={value as ReactNode}>
      <RenderNext iter={iter} />
    </Suspense>
  );
}

export function GeneratorComponent<P>(genFn: AsyncGeneratorFn<P>) {
  return async function Component(props: P) {
    const iter = genFn(props);
    return <RenderNext iter={iter} />;
  };
}



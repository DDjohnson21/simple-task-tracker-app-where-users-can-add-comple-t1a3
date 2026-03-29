export class Span {
  async traceAsyncFn(fn: () => Promise<void>): Promise<void> {
    console.log('Tracing async function...');
    await fn();
    console.log('Tracing completed.');
  }
}
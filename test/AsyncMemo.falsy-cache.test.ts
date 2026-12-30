import { AsyncMemo } from '../src';

describe('AsyncMemo falsy cache values', () => {
  it.each([0, '', false, null] as const)('should reuse cached falsy result %p without re-running asyncFn', async (value) => {
    const asyncMemo = new AsyncMemo({ prefix: `falsy_${String(value)}` });
    const asyncFn = jest.fn(async () => value);

    const first = await asyncMemo.run(asyncFn, 'key');
    const second = await asyncMemo.run(asyncFn, 'key');

    expect(first).toBe(value);
    expect(second).toBe(value);
    expect(asyncFn).toHaveBeenCalledTimes(1);
    expect(asyncMemo.cache.has('key')).toBe(true);
  });
});

import { sum, multiply } from '../src/sum.js';

describe('sum', () => {
  test('adds two numbers', () => {
    expect(sum(1, 2)).toBe(3);
  });

  test('adds negative numbers', () => {
    expect(sum(-1, -2)).toBe(-3);
  });
});

describe('multiply', () => {
  test('multiplies two numbers', () => {
    expect(multiply(2, 3)).toBe(6);
  });

  test('multiplies with zero', () => {
    expect(multiply(5, 0)).toBe(0);
  });
});

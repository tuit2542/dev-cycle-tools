import { add } from './math';

describe('add function', () => {
  it('should add two positive integers correctly', () => {
    const result: number = add(2, 3);
    expect(result).toBe(5);
  });

  it('should add negative integers correctly', () => {
    const result: number = add(-1, -1);
    expect(result).toBe(-2);
  });

  it('should return the same number when adding zero', () => {
    const result: number = add(5, 0);
    expect(result).toBe(5);
  });

  it('should correctly handle large numbers', () => {
    const result: number = add(1000000, 2000000);
    expect(result).toBe(3000000);
  });

  it('should handle floating point numbers with appropriate precision', () => {
    const result: number = add(0.1, 0.2);
    expect(result).toBeCloseTo(0.3);
  });
});
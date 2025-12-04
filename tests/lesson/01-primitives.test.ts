import { describe, test, expect } from 'vitest';

describe('Lesson 1: Primitives', () => {
  describe('Numbers', () => {
    test('number type holds integers and floats', () => {
      const integer: number = 42;
      const float: number = 3.14;
      const negative: number = -10;

      expect(integer).toBe(42);
      expect(float).toBe(3.14);
      expect(negative).toBe(-10);
    });

    test('validates non-negative numbers', () => {
      const isValidNumber = (value: number): boolean => value >= 0;

      expect(isValidNumber(42)).toBe(true);
      expect(isValidNumber(0)).toBe(true);
      expect(isValidNumber(-1)).toBe(false);
    });

    test('parses string to number safely with union types', () => {
      const parseIntSafely = (value: string): number | null => {
        const parsed = parseInt(value, 10);
        return isNaN(parsed) ? null : parsed;
      };

      expect(parseIntSafely('123')).toBe(123);
      expect(parseIntSafely('abc')).toBeNull();
      expect(parseIntSafely('45.67')).toBe(45);
    });
  });

  describe('Strings', () => {
    test('string literals and template literals', () => {
      const simple: string = 'hello';
      const withQuotes: string = 'world';
      const name: string = 'TypeScript';
      const greeting: string = `Hello, ${name}!`;

      expect(simple).toBe('hello');
      expect(withQuotes).toBe('world');
      expect(name).toBe('TypeScript');
      expect(greeting).toBe('Hello, TypeScript!');
    });

    test('string concatenation', () => {
      const concatenate = (first: string, second: string): string =>
        `${first} ${second}`;

      expect(concatenate('hello', 'world')).toBe('hello world');
      expect(concatenate('foo', 'bar')).toBe('foo bar');
    });
  });

  describe('Booleans', () => {
    test('boolean values and operations', () => {
      const isTrue: boolean = true;
      const isFalse: boolean = false;

      expect(isTrue).toBe(true);
      expect(isFalse).toBe(false);
      expect(!isTrue).toBe(false);
      expect(!isFalse).toBe(true);
    });

    test('boolean logic', () => {
      const toggleFlag = (flag: boolean): boolean => !flag;

      expect(toggleFlag(true)).toBe(false);
      expect(toggleFlag(false)).toBe(true);
    });

    test('comparison operations return boolean', () => {
      expect(5 > 3).toBe(true);
      expect(10 === 10).toBe(true);
      expect('a' === 'b').toBe(false);
    });
  });
});

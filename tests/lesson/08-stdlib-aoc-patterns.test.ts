import { describe, test, expect } from 'vitest';

describe('Lesson 6: Standard Library & AoC Patterns', () => {
    describe('String Methods', () => {
        test('string parsing and manipulation', () => {
            const input = '1,2,3,4,5';

            // Split
            const numbers = input.split(',').map(Number);
            expect(numbers).toEqual([1, 2, 3, 4, 5]);

            // Trim whitespace
            const padded = '  hello  ';
            expect(padded.trim()).toBe('hello');
            expect(padded.trimStart()).toBe('hello  ');
            expect(padded.trimEnd()).toBe('  hello');

            // Replace
            const text = 'hello world';
            expect(text.replace('world', 'TypeScript')).toBe('hello TypeScript');
            expect(text.replaceAll('l', 'L')).toBe('heLLo worLd');

            // Substring operations
            expect(text.substring(0, 5)).toBe('hello');
            expect(text.slice(6)).toBe('world');
            expect(text.slice(-5)).toBe('world');

            // Includes, startsWith, endsWith
            expect(text.includes('lo')).toBe(true);
            expect(text.startsWith('hello')).toBe(true);
            expect(text.endsWith('world')).toBe(true);
        });

        test('string iteration and character access', () => {
            const word = 'hello';

            // Character access
            expect(word[0]).toBe('h');
            expect(word.charAt(1)).toBe('e');
            expect(word.charCodeAt(0)).toBe(104); // 'h' ASCII code

            // Iterate characters
            const chars = [...word];
            expect(chars).toEqual(['h', 'e', 'l', 'l', 'o']);

            // Split into array
            const letters = word.split('');
            expect(letters).toEqual(['h', 'e', 'l', 'l', 'o']);
        });

        test('string construction', () => {
            // Repeat
            expect('ab'.repeat(3)).toBe('ababab');

            // Pad
            expect('5'.padStart(3, '0')).toBe('005');
            expect('5'.padEnd(3, '0')).toBe('500');

            // Join array to string
            const words = ['hello', 'world'];
            expect(words.join(' ')).toBe('hello world');
            expect(words.join('')).toBe('helloworld');
        });

        test('regular expressions', () => {
            const text = 'The year is 2024, and the day is 15';

            // Match all numbers
            const numbers = text.match(/\d+/g);
            expect(numbers).toEqual(['2024', '15']);

            // Test pattern
            expect(/\d{4}/.test(text)).toBe(true);

            // Replace with regex
            const censored = text.replace(/\d+/g, 'X');
            expect(censored).toBe('The year is X, and the day is X');

            // Extract with groups
            const pattern = /year is (\d+)/;
            const match = text.match(pattern);
            expect(match?.[1]).toBe('2024');
        });
    });

    describe('Number Methods', () => {
        test('number parsing and conversion', () => {
            // parseInt / parseFloat
            expect(parseInt('42')).toBe(42);
            expect(parseInt('42.7')).toBe(42);
            expect(parseFloat('3.14')).toBe(3.14);
            expect(parseInt('ff', 16)).toBe(255); // Hexadecimal

            // Number constructor
            expect(Number('123')).toBe(123);
            expect(Number('3.14')).toBe(3.14);
            expect(isNaN(Number('abc'))).toBe(true);

            // toString with radix
            expect((255).toString(16)).toBe('ff');
            expect((10).toString(2)).toBe('1010');
        });

        test('number checking', () => {
            expect(Number.isInteger(42)).toBe(true);
            expect(Number.isInteger(42.5)).toBe(false);

            expect(Number.isFinite(42)).toBe(true);
            expect(Number.isFinite(Infinity)).toBe(false);

            expect(Number.isNaN(NaN)).toBe(true);
            expect(Number.isNaN(42)).toBe(false);
        });

        test('number formatting', () => {
            const num = 3.14159;

            expect(num.toFixed(2)).toBe('3.14');
            expect(num.toPrecision(3)).toBe('3.14');
            expect((1234.5).toExponential(2)).toBe('1.23e+3');
        });
    });

    describe('Math Object', () => {
        test('basic math operations', () => {
            expect(Math.abs(-5)).toBe(5);
            expect(Math.floor(3.7)).toBe(3);
            expect(Math.ceil(3.2)).toBe(4);
            expect(Math.round(3.5)).toBe(4);
            expect(Math.trunc(3.7)).toBe(3); // Remove decimal part

            expect(Math.min(1, 2, 3)).toBe(1);
            expect(Math.max(1, 2, 3)).toBe(3);

            expect(Math.pow(2, 3)).toBe(8);
            expect(Math.sqrt(16)).toBe(4);
            expect(Math.cbrt(27)).toBe(3); // Cube root
        });

        test('advanced math', () => {
            expect(Math.sign(-5)).toBe(-1);
            expect(Math.sign(0)).toBe(0);
            expect(Math.sign(5)).toBe(1);

            // Trigonometry (in radians)
            expect(Math.sin(Math.PI / 2)).toBeCloseTo(1);
            expect(Math.cos(0)).toBe(1);

            // Logarithms
            expect(Math.log(Math.E)).toBeCloseTo(1);
            expect(Math.log10(100)).toBe(2);
            expect(Math.log2(8)).toBe(3);
        });
    });

    describe('Array Methods - Advanced', () => {
        test('flatMap - map and flatten', () => {
            const words = ['hello world', 'foo bar'];

            const allWords = words.flatMap((phrase) => phrase.split(' '));
            expect(allWords).toEqual(['hello', 'world', 'foo', 'bar']);

            // Useful for expanding ranges
            const ranges = [
                [1, 2],
                [3, 4, 5],
            ];
            const flat = ranges.flatMap((arr) => arr);
            expect(flat).toEqual([1, 2, 3, 4, 5]);
        });

        test('slice and splice', () => {
            const numbers = [1, 2, 3, 4, 5];

            // Slice - non-mutating
            expect(numbers.slice(1, 3)).toEqual([2, 3]);
            expect(numbers.slice(-2)).toEqual([4, 5]);
            expect(numbers).toEqual([1, 2, 3, 4, 5]); // Original unchanged

            // Splice - mutating (avoid in pure functions)
            const copy = [...numbers];
            const removed = copy.splice(2, 2, 10, 11);
            expect(removed).toEqual([3, 4]);
            expect(copy).toEqual([1, 2, 10, 11, 5]);
        });

        test('indexOf, lastIndexOf, includes', () => {
            const numbers = [1, 2, 3, 2, 1];

            expect(numbers.indexOf(2)).toBe(1);
            expect(numbers.lastIndexOf(2)).toBe(3);
            expect(numbers.includes(3)).toBe(true);
            expect(numbers.includes(5)).toBe(false);

            // findIndex for complex conditions
            expect(numbers.findIndex((n) => n > 2)).toBe(2);
        });

        test('sorting and reversing', () => {
            const numbers = [3, 1, 4, 1, 5, 9];

            // Sort (mutates original, so copy first)
            const sorted = [...numbers].sort((a, b) => a - b);
            expect(sorted).toEqual([1, 1, 3, 4, 5, 9]);

            // Reverse
            const reversed = [...numbers].reverse();
            expect(reversed).toEqual([9, 5, 1, 4, 1, 3]);

            // Sort strings
            const words = ['banana', 'apple', 'cherry'];
            expect([...words].sort()).toEqual(['apple', 'banana', 'cherry']);
        });

        test('Array.from - create arrays', () => {
            // From string
            expect(Array.from('abc')).toEqual(['a', 'b', 'c']);

            // From range with mapper
            const range = Array.from({ length: 5 }, (_, i) => i);
            expect(range).toEqual([0, 1, 2, 3, 4]);

            // From Set
            const set = new Set([1, 2, 3, 2, 1]);
            expect(Array.from(set)).toEqual([1, 2, 3]);
        });
    });

    describe('Set - Unique Collections', () => {
        test('Set basics', () => {
            const set = new Set([1, 2, 3, 2, 1]);

            expect(set.size).toBe(3);
            expect(set.has(2)).toBe(true);
            expect(set.has(5)).toBe(false);

            set.add(4);
            expect(set.has(4)).toBe(true);

            set.delete(2);
            expect(set.has(2)).toBe(false);

            // Convert back to array
            expect([...set]).toEqual([1, 3, 4]);
        });

        test('Set operations', () => {
            const a = new Set([1, 2, 3]);
            const b = new Set([3, 4, 5]);

            // Union
            const union = new Set([...a, ...b]);
            expect([...union].sort()).toEqual([1, 2, 3, 4, 5]);

            // Intersection
            const intersection = new Set([...a].filter((x) => b.has(x)));
            expect([...intersection]).toEqual([3]);

            // Difference
            const difference = new Set([...a].filter((x) => !b.has(x)));
            expect([...difference].sort()).toEqual([1, 2]);
        });

        test('Set for deduplication', () => {
            const numbers = [1, 2, 2, 3, 3, 3, 4];
            const unique = [...new Set(numbers)];

            expect(unique).toEqual([1, 2, 3, 4]);
        });
    });

    describe('Map - Key-Value Collections', () => {
        test('Map basics', () => {
            const map = new Map<string, number>();

            map.set('a', 1);
            map.set('b', 2);
            map.set('c', 3);

            expect(map.get('a')).toBe(1);
            expect(map.has('b')).toBe(true);
            expect(map.size).toBe(3);

            map.delete('b');
            expect(map.has('b')).toBe(false);

            // Iterate
            const entries = [...map.entries()];
            expect(entries).toEqual([
                ['a', 1],
                ['c', 3],
            ]);
        });

        test('Map with complex keys', () => {
            // Map can use objects as keys (unlike plain objects)
            const map = new Map<{ id: number }, string>();

            const key1 = { id: 1 };
            const key2 = { id: 2 };

            map.set(key1, 'first');
            map.set(key2, 'second');

            expect(map.get(key1)).toBe('first');
            expect(map.get(key2)).toBe('second');
        });

        test('counting with Map', () => {
            const letters = ['a', 'b', 'a', 'c', 'b', 'a'];

            const counts = new Map<string, number>();
            for (const letter of letters) {
                counts.set(letter, (counts.get(letter) ?? 0) + 1);
            }

            expect(counts.get('a')).toBe(3);
            expect(counts.get('b')).toBe(2);
            expect(counts.get('c')).toBe(1);
        });

        test('Map from entries', () => {
            const entries: [string, number][] = [
                ['a', 1],
                ['b', 2],
                ['c', 3],
            ];

            const map = new Map(entries);
            expect(map.get('b')).toBe(2);
        });
    });

    describe('Common AoC Patterns', () => {
        test('parsing input lines', () => {
            const input = `1 2 3
4 5 6
7 8 9`;

            const grid = input
                .split('\n')
                .map((line) => line.split(' ').map(Number));

            expect(grid).toEqual([
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
            ]);
        });

        test('grid/2D array navigation', () => {
            const grid = [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
            ];

            const directions = [
                [-1, 0], // up
                [1, 0], // down
                [0, -1], // left
                [0, 1], // right
            ];

            const getNeighbors = (row: number, col: number): number[] => {
                const neighbors: number[] = [];

                for (const [dr, dc] of directions) {
                    const newRow = row + dr;
                    const newCol = col + dc;

                    if (
                        newRow >= 0 &&
                        newRow < grid.length &&
                        newCol >= 0 &&
                        newCol < grid[0].length
                    ) {
                        neighbors.push(grid[newRow][newCol]);
                    }
                }

                return neighbors;
            };

            expect(getNeighbors(1, 1)).toEqual([2, 8, 4, 6]); // Center
            expect(getNeighbors(0, 0)).toEqual([4, 2]); // Top-left corner
        });

        test('range generation', () => {
            const range = (start: number, end: number): number[] => {
                return Array.from({ length: end - start + 1 }, (_, i) => start + i);
            };

            expect(range(1, 5)).toEqual([1, 2, 3, 4, 5]);
            expect(range(0, 3)).toEqual([0, 1, 2, 3]);
        });

        test('frequency counting', () => {
            const countFrequency = <T>(items: T[]): Map<T, number> => {
                const map = new Map<T, number>();
                for (const item of items) {
                    map.set(item, (map.get(item) ?? 0) + 1);
                }
                return map;
            };

            const numbers = [1, 2, 2, 3, 3, 3];
            const freq = countFrequency(numbers);

            expect(freq.get(1)).toBe(1);
            expect(freq.get(2)).toBe(2);
            expect(freq.get(3)).toBe(3);
        });

        test('grouping by key', () => {
            type Person = { name: string; age: number };

            const groupBy = <T, K extends string | number>(
                items: T[],
                keyFn: (item: T) => K
            ): Map<K, T[]> => {
                const map = new Map<K, T[]>();
                for (const item of items) {
                    const key = keyFn(item);
                    const group = map.get(key) ?? [];
                    group.push(item);
                    map.set(key, group);
                }
                return map;
            };

            const people: Person[] = [
                { name: 'Alice', age: 30 },
                { name: 'Bob', age: 25 },
                { name: 'Charlie', age: 30 },
            ];

            const byAge = groupBy(people, (p) => p.age);

            expect(byAge.get(30)?.map((p) => p.name)).toEqual(['Alice', 'Charlie']);
            expect(byAge.get(25)?.map((p) => p.name)).toEqual(['Bob']);
        });

        test('sliding window', () => {
            const slidingWindow = <T>(arr: T[], size: number): T[][] => {
                const windows: T[][] = [];
                for (let i = 0; i <= arr.length - size; i++) {
                    windows.push(arr.slice(i, i + size));
                }
                return windows;
            };

            const numbers = [1, 2, 3, 4, 5];
            const windows = slidingWindow(numbers, 3);

            expect(windows).toEqual([
                [1, 2, 3],
                [2, 3, 4],
                [3, 4, 5],
            ]);
        });

        test('pairs and combinations', () => {
            const pairs = <T>(arr: T[]): [T, T][] => {
                const result: [T, T][] = [];
                for (let i = 0; i < arr.length; i++) {
                    for (let j = i + 1; j < arr.length; j++) {
                        result.push([arr[i], arr[j]]);
                    }
                }
                return result;
            };

            expect(pairs([1, 2, 3])).toEqual([
                [1, 2],
                [1, 3],
                [2, 3],
            ]);
        });

        test('manhattan distance', () => {
            const manhattanDistance = (
                x1: number,
                y1: number,
                x2: number,
                y2: number
            ): number => {
                return Math.abs(x1 - x2) + Math.abs(y1 - y2);
            };

            expect(manhattanDistance(0, 0, 3, 4)).toBe(7);
            expect(manhattanDistance(1, 1, 4, 5)).toBe(7);
        });

        test('sum and product helpers', () => {
            const sum = (numbers: number[]): number => {
                return numbers.reduce((acc, n) => acc + n, 0);
            };

            const product = (numbers: number[]): number => {
                return numbers.reduce((acc, n) => acc * n, 1);
            };

            expect(sum([1, 2, 3, 4, 5])).toBe(15);
            expect(product([1, 2, 3, 4, 5])).toBe(120);
        });

        test('memoization for dynamic programming', () => {
            const memoize = <Args extends unknown[], Result>(
                fn: (...args: Args) => Result
            ): ((...args: Args) => Result) => {
                const cache = new Map<string, Result>();

                return (...args: Args): Result => {
                    const key = JSON.stringify(args);

                    if (cache.has(key)) {
                        return cache.get(key)!;
                    }

                    const result = fn(...args);
                    cache.set(key, result);
                    return result;
                };
            };

            let callCount = 0;

            const fibonacci = memoize((n: number): number => {
                callCount++;
                if (n <= 1) return n;
                return fibonacci(n - 1) + fibonacci(n - 2);
            });

            expect(fibonacci(10)).toBe(55);
            const firstCallCount = callCount;

            callCount = 0;
            expect(fibonacci(10)).toBe(55); // Cached
            expect(callCount).toBe(0);
        });
    });

    describe('Object Methods', () => {
        test('Object.keys, values, entries', () => {
            const obj = { a: 1, b: 2, c: 3 };

            expect(Object.keys(obj)).toEqual(['a', 'b', 'c']);
            expect(Object.values(obj)).toEqual([1, 2, 3]);
            expect(Object.entries(obj)).toEqual([
                ['a', 1],
                ['b', 2],
                ['c', 3],
            ]);
        });

        test('Object.fromEntries', () => {
            const entries: [string, number][] = [
                ['a', 1],
                ['b', 2],
            ];

            const obj = Object.fromEntries(entries);
            expect(obj).toEqual({ a: 1, b: 2 });
        });

        test('Object destructuring and spread', () => {
            const obj = { a: 1, b: 2, c: 3 };

            const { a, ...rest } = obj;
            expect(a).toBe(1);
            expect(rest).toEqual({ b: 2, c: 3 });

            const merged = { ...obj, d: 4 };
            expect(merged).toEqual({ a: 1, b: 2, c: 3, d: 4 });
        });
    });
});
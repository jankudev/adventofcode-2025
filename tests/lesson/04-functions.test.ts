import { describe, test, expect } from 'vitest';

describe('Lesson 4: Functions & Functional Programming', () => {
    describe('Function Declaration Styles', () => {
        test('function declaration', () => {
            function add(a: number, b: number): number {
                return a + b;
            }

            expect(add(2, 3)).toBe(5);
        });

        test('function expression', () => {
            const multiply = function (a: number, b: number): number {
                return a * b;
            };

            expect(multiply(4, 5)).toBe(20);
        });

        test('arrow function', () => {
            const subtract = (a: number, b: number): number => a - b;

            // Multi-line arrow function
            const divide = (a: number, b: number): number => {
                if (b === 0) throw new Error('Division by zero');
                return a / b;
            };

            expect(subtract(10, 3)).toBe(7);
            expect(divide(10, 2)).toBe(5);
        });

        test('arrow functions and this context', () => {
            // Arrow functions preserve lexical 'this'
            const counter = {
                count: 0,
                increment: function () {
                    // Regular function - 'this' refers to counter
                    this.count++;
                },
                incrementDelayed: function () {
                    // Arrow function preserves 'this' from enclosing scope
                    setTimeout(() => {
                        this.count++;
                    }, 0);
                },
            };

            counter.increment();
            expect(counter.count).toBe(1);
        });
    });

    describe('Function Parameters', () => {
        test('optional parameters', () => {
            const greet = (name: string, greeting?: string): string => {
                return greeting ? `${greeting}, ${name}!` : `Hello, ${name}!`;
            };

            expect(greet('Alice')).toBe('Hello, Alice!');
            expect(greet('Bob', 'Hi')).toBe('Hi, Bob!');
        });

        test('default parameters', () => {
            const greet = (name: string, greeting: string = 'Hello'): string => {
                return `${greeting}, ${name}!`;
            };

            expect(greet('Alice')).toBe('Hello, Alice!');
            expect(greet('Bob', 'Hi')).toBe('Hi, Bob!');
        });

        test('rest parameters', () => {
            const sum = (...numbers: number[]): number => {
                return numbers.reduce((total, n) => total + n, 0);
            };

            expect(sum(1, 2, 3)).toBe(6);
            expect(sum(1, 2, 3, 4, 5)).toBe(15);
            expect(sum()).toBe(0);
        });

        test('destructured parameters', () => {
            type Point = { x: number; y: number };

            const getDistance = ({ x, y }: Point): number => {
                return Math.sqrt(x * x + y * y);
            };

            expect(getDistance({ x: 3, y: 4 })).toBe(5);

            // Array destructuring
            const getFirst = ([first]: number[]): number => first;
            expect(getFirst([10, 20, 30])).toBe(10);
        });
    });

    describe('Function Return Types', () => {
        test('explicit return types', () => {
            const add = (a: number, b: number): number => a + b;

            // Type inference works but explicit is clearer
            const multiply = (a: number, b: number): number => a * b;

            expect(add(2, 3)).toBe(5);
            expect(multiply(4, 5)).toBe(20);
        });

        test('void return type', () => {
            const logMessage = (message: string): void => {
                // Function that doesn't return anything
                // In real code: console.log(message);
            };

            const result = logMessage('Hello');
            expect(result).toBeUndefined();
        });

        test('never return type', () => {
            // Function that never returns (throws or infinite loop)
            const throwError = (message: string): never => {
                throw new Error(message);
            };

            expect(() => throwError('Oops')).toThrow('Oops');
        });

        test('union return types', () => {
            const parseNumber = (input: string): number | null => {
                const result = parseInt(input, 10);
                return isNaN(result) ? null : result;
            };

            expect(parseNumber('42')).toBe(42);
            expect(parseNumber('abc')).toBeNull();
        });
    });

    describe('Function Type Signatures', () => {
        test('function types', () => {
            // Type alias for function signature
            type BinaryOperation = (a: number, b: number) => number;

            const add: BinaryOperation = (a, b) => a + b;
            const multiply: BinaryOperation = (a, b) => a * b;

            expect(add(2, 3)).toBe(5);
            expect(multiply(4, 5)).toBe(20);
        });

        test('function as parameter (callback)', () => {
            const processNumbers = (
                numbers: number[],
                operation: (n: number) => number
            ): number[] => {
                return numbers.map(operation);
            };

            const double = (n: number): number => n * 2;
            const square = (n: number): number => n * n;

            expect(processNumbers([1, 2, 3], double)).toEqual([2, 4, 6]);
            expect(processNumbers([1, 2, 3], square)).toEqual([1, 4, 9]);
        });

        test('function returning function (higher-order function)', () => {
            const multiplier = (factor: number) => {
                return (value: number): number => value * factor;
            };

            const double = multiplier(2);
            const triple = multiplier(3);

            expect(double(5)).toBe(10);
            expect(triple(5)).toBe(15);
        });
    });

    describe('Generic Functions', () => {
        test('basic generic function', () => {
            const identity = <T>(value: T): T => value;

            expect(identity<number>(42)).toBe(42);
            expect(identity<string>('hello')).toBe('hello');
            expect(identity([1, 2, 3])).toEqual([1, 2, 3]); // Type inferred
        });

        test('generic function with constraints', () => {
            const getLength = <T extends { length: number }>(item: T): number => {
                return item.length;
            };

            expect(getLength('hello')).toBe(5);
            expect(getLength([1, 2, 3])).toBe(3);
            expect(getLength({ length: 10 })).toBe(10);
            // expect(getLength(42)); // Error: number doesn't have length
        });

        test('generic function with multiple type parameters', () => {
            const pair = <T, U>(first: T, second: U): [T, U] => {
                return [first, second];
            };

            expect(pair(1, 'one')).toEqual([1, 'one']);
            expect(pair('hello', true)).toEqual(['hello', true]);
        });

        test('generic array operations', () => {
            const first = <T>(items: T[]): T | undefined => {
                return items[0];
            };

            const last = <T>(items: T[]): T | undefined => {
                return items[items.length - 1];
            };

            expect(first([1, 2, 3])).toBe(1);
            expect(last(['a', 'b', 'c'])).toBe('c');
            expect(first([])).toBeUndefined();
        });
    });

    describe('Functional Programming Patterns', () => {
        test('map - transform each element', () => {
            const numbers = [1, 2, 3, 4, 5];

            const doubled = numbers.map((n) => n * 2);
            const squared = numbers.map((n) => n * n);
            const strings = numbers.map((n) => n.toString());

            expect(doubled).toEqual([2, 4, 6, 8, 10]);
            expect(squared).toEqual([1, 4, 9, 16, 25]);
            expect(strings).toEqual(['1', '2', '3', '4', '5']);
        });

        test('filter - keep elements matching predicate', () => {
            const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

            const evens = numbers.filter((n) => n % 2 === 0);
            const greaterThanFive = numbers.filter((n) => n > 5);

            expect(evens).toEqual([2, 4, 6, 8, 10]);
            expect(greaterThanFive).toEqual([6, 7, 8, 9, 10]);
        });

        test('reduce - accumulate to single value', () => {
            const numbers = [1, 2, 3, 4, 5];

            // Sum
            const sum = numbers.reduce((acc, n) => acc + n, 0);
            expect(sum).toBe(15);

            // Product
            const product = numbers.reduce((acc, n) => acc * n, 1);
            expect(product).toBe(120);

            // Max
            const max = numbers.reduce((acc, n) => Math.max(acc, n), -Infinity);
            expect(max).toBe(5);

            // Group by even/odd
            const grouped = numbers.reduce(
                (acc, n) => {
                    const key = n % 2 === 0 ? 'even' : 'odd';
                    acc[key].push(n);
                    return acc;
                },
                { even: [] as number[], odd: [] as number[] }
            );
            expect(grouped.even).toEqual([2, 4]);
            expect(grouped.odd).toEqual([1, 3, 5]);
        });

        test('chaining operations', () => {
            const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

            const result = numbers
                .filter((n) => n % 2 === 0) // Get evens: [2, 4, 6, 8, 10]
                .map((n) => n * n) // Square them: [4, 16, 36, 64, 100]
                .reduce((acc, n) => acc + n, 0); // Sum: 220

            expect(result).toBe(220);
        });

        test('pure functions - no side effects', () => {
            // Pure function: same input always gives same output
            const add = (a: number, b: number): number => a + b;

            expect(add(2, 3)).toBe(5);
            expect(add(2, 3)).toBe(5); // Always same result

            // Impure function example (don't do this in pure FP)
            let counter = 0;
            const impureIncrement = (): number => ++counter;

            expect(impureIncrement()).toBe(1);
            expect(impureIncrement()).toBe(2); // Different results!
        });

        test('immutability - avoid mutations', () => {
            const original = [1, 2, 3];

            // Bad: mutates original
            // original.push(4);

            // Good: create new array
            const withFour = [...original, 4];

            expect(original).toEqual([1, 2, 3]);
            expect(withFour).toEqual([1, 2, 3, 4]);

            // Object immutability
            const user = { name: 'Alice', age: 30 };
            const olderUser = { ...user, age: 31 };

            expect(user.age).toBe(30);
            expect(olderUser.age).toBe(31);
        });
    });

    describe('Function Composition', () => {
        test('compose functions manually', () => {
            const double = (n: number): number => n * 2;
            const addOne = (n: number): number => n + 1;
            const square = (n: number): number => n * n;

            // Compose: square(addOne(double(x)))
            const compute = (x: number): number => square(addOne(double(x)));

            expect(compute(3)).toBe(49); // (3 * 2 + 1)^2 = 7^2 = 49
        });

        test('pipe - left to right composition', () => {
            // Pipe helper (simplified)
            const pipe =
                <T>(...fns: ((arg: T) => T)[]) =>
                    (value: T): T =>
                        fns.reduce((acc, fn) => fn(acc), value);

            const double = (n: number): number => n * 2;
            const addOne = (n: number): number => n + 1;
            const square = (n: number): number => n * n;

            const compute = pipe(double, addOne, square);

            expect(compute(3)).toBe(49); // 3 -> 6 -> 7 -> 49
        });

        test('partial application and currying', () => {
            // Curried function
            const add = (a: number) => (b: number) => a + b;

            const addFive = add(5);
            const addTen = add(10);

            expect(addFive(3)).toBe(8);
            expect(addTen(3)).toBe(13);

            // Multi-parameter currying
            const multiply = (a: number) => (b: number) => (c: number) => a * b * c;

            const double = multiply(2);
            const doubleThenTriple = double(3);

            expect(doubleThenTriple(4)).toBe(24); // 2 * 3 * 4
        });
    });

    describe('Practical Function Patterns', () => {
        test('predicate functions', () => {
            type Predicate<T> = (value: T) => boolean;

            const isEven: Predicate<number> = (n) => n % 2 === 0;
            const isPositive: Predicate<number> = (n) => n > 0;
            const isNonEmpty: Predicate<string> = (s) => s.length > 0;

            expect([1, 2, 3, 4].filter(isEven)).toEqual([2, 4]);
            expect([-1, 0, 1, 2].filter(isPositive)).toEqual([1, 2]);
            expect(['', 'a', '', 'b'].filter(isNonEmpty)).toEqual(['a', 'b']);
        });

        test('comparator functions', () => {
            type Comparator<T> = (a: T, b: T) => number;

            const byAge: Comparator<{ age: number }> = (a, b) => a.age - b.age;
            const byName: Comparator<{ name: string }> = (a, b) =>
                a.name.localeCompare(b.name);

            const users = [
                { name: 'Charlie', age: 25 },
                { name: 'Alice', age: 30 },
                { name: 'Bob', age: 20 },
            ];

            const sortedByAge = [...users].sort(byAge);
            const sortedByName = [...users].sort(byName);

            expect(sortedByAge.map((u) => u.age)).toEqual([20, 25, 30]);
            expect(sortedByName.map((u) => u.name)).toEqual([
                'Alice',
                'Bob',
                'Charlie',
            ]);
        });

        test('memoization - cache expensive computations', () => {
            const memoize = <T extends unknown[], R>(
                fn: (...args: T) => R
            ): ((...args: T) => R) => {
                const cache = new Map<string, R>();

                return (...args: T): R => {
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
            const expensiveOperation = (n: number): number => {
                callCount++;
                return n * n;
            };

            const memoized = memoize(expensiveOperation);

            expect(memoized(5)).toBe(25);
            expect(callCount).toBe(1);

            expect(memoized(5)).toBe(25); // Cached
            expect(callCount).toBe(1); // Not called again

            expect(memoized(6)).toBe(36);
            expect(callCount).toBe(2);
        });

        test('retry pattern', () => {
            const retry = <T>(
                fn: () => T,
                maxAttempts: number,
                shouldRetry: (error: unknown) => boolean
            ): T => {
                let lastError: unknown;

                for (let attempt = 1; attempt <= maxAttempts; attempt++) {
                    try {
                        return fn();
                    } catch (error) {
                        lastError = error;
                        if (attempt === maxAttempts || !shouldRetry(error)) {
                            throw error;
                        }
                    }
                }

                throw lastError;
            };

            let attempts = 0;
            const unreliableOperation = (): string => {
                attempts++;
                if (attempts < 3) {
                    throw new Error('Temporary failure');
                }
                return 'Success';
            };

            const result = retry(
                unreliableOperation,
                5,
                (error) => error instanceof Error && error.message === 'Temporary failure'
            );

            expect(result).toBe('Success');
            expect(attempts).toBe(3);
        });
    });
});
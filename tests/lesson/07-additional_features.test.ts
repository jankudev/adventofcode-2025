import { describe, test, expect } from 'vitest';

describe('Lesson 6.5: Additional Important TypeScript Features', () => {
    describe('Type Assertions & Casting', () => {
        test('as keyword for type assertion', () => {
            const value: unknown = 'hello';

            // Type assertion - tell TypeScript what type it is
            const str = value as string;
            expect(str.toUpperCase()).toBe('HELLO');

            // Alternative syntax (avoid in TSX/React)
            const str2 = <string>value;
            expect(str2.length).toBe(5);
        });

        test('const assertion for literal types', () => {
            // Without const assertion
            const config1 = {
                host: 'localhost',
                port: 3000,
            };
            // Type: { host: string; port: number }

            // With const assertion
            const config2 = {
                host: 'localhost',
                port: 3000,
            } as const;
            // Type: { readonly host: "localhost"; readonly port: 3000 }

            expect(config2.host).toBe('localhost');
            // config2.host = 'other'; // Error: readonly
        });

        test('const assertion with arrays', () => {
            // Without const assertion
            const arr1 = [1, 2, 3];
            // Type: number[]

            // With const assertion
            const arr2 = [1, 2, 3] as const;
            // Type: readonly [1, 2, 3]

            expect(arr2[0]).toBe(1);
            // arr2[0] = 5; // Error: readonly
            // arr2.push(4); // Error: readonly
        });

        test('satisfies operator (TypeScript 4.9+)', () => {
            type Color = { r: number; g: number; b: number } | string;

            // satisfies ensures type correctness while preserving literal types
            const color = { r: 255, g: 0, b: 0 } satisfies Color;

            expect(color.r).toBe(255);
            // TypeScript knows color is an object, not a string
        });

        test('non-null assertion operator (!)', () => {
            const getValue = (): string | null => {
                return 'value';
            };

            // Tell TypeScript: "I know this won't be null"
            const value = getValue()!;
            expect(value.toUpperCase()).toBe('VALUE');

            // Be careful! Runtime error if actually null
            // const nullValue = null;
            // const danger = nullValue!.toString(); // Runtime error!
        });
    });

    describe('Error Handling', () => {
        test('try-catch-finally', () => {
            const divide = (a: number, b: number): number => {
                try {
                    if (b === 0) {
                        throw new Error('Division by zero');
                    }
                    return a / b;
                } catch (error) {
                    if (error instanceof Error) {
                        throw new Error(`Failed: ${error.message}`);
                    }
                    throw error;
                }
            };

            expect(divide(10, 2)).toBe(5);
            expect(() => divide(10, 0)).toThrow('Failed: Division by zero');
        });

        test('custom error classes', () => {
            class ValidationError extends Error {
                constructor(
                    message: string,
                    public field: string
                ) {
                    super(message);
                    this.name = 'ValidationError';
                }
            }

            const validate = (value: string): void => {
                if (value.length === 0) {
                    throw new ValidationError('Field cannot be empty', 'name');
                }
            };

            try {
                validate('');
            } catch (error) {
                if (error instanceof ValidationError) {
                    expect(error.field).toBe('name');
                    expect(error.message).toBe('Field cannot be empty');
                }
            }
        });

        test('type narrowing with error handling', () => {
            const processError = (error: unknown): string => {
                if (error instanceof Error) {
                    return error.message;
                }
                if (typeof error === 'string') {
                    return error;
                }
                return 'Unknown error';
            };

            expect(processError(new Error('Test'))).toBe('Test');
            expect(processError('String error')).toBe('String error');
            expect(processError(123)).toBe('Unknown error');
        });

        test('finally block always executes', () => {
            let cleanupCalled = false;

            const operation = (shouldFail: boolean): string => {
                try {
                    if (shouldFail) {
                        throw new Error('Failed');
                    }
                    return 'success';
                } catch (error) {
                    return 'error';
                } finally {
                    cleanupCalled = true;
                }
            };

            expect(operation(false)).toBe('success');
            expect(cleanupCalled).toBe(true);

            cleanupCalled = false;
            expect(operation(true)).toBe('error');
            expect(cleanupCalled).toBe(true);
        });
    });

    describe('Destructuring', () => {
        test('array destructuring', () => {
            const numbers = [1, 2, 3, 4, 5];

            const [first, second] = numbers;
            expect(first).toBe(1);
            expect(second).toBe(2);

            // Skip elements
            const [, , third] = numbers;
            expect(third).toBe(3);

            // Rest operator
            const [head, ...tail] = numbers;
            expect(head).toBe(1);
            expect(tail).toEqual([2, 3, 4, 5]);
        });

        test('array destructuring with defaults', () => {
            const arr = [1];

            const [first, second = 10] = arr;
            expect(first).toBe(1);
            expect(second).toBe(10);
        });

        test('object destructuring', () => {
            const user = {
                name: 'Alice',
                age: 30,
                email: 'alice@example.com',
            };

            const { name, age } = user;
            expect(name).toBe('Alice');
            expect(age).toBe(30);

            // Rename variables
            const { name: userName, age: userAge } = user;
            expect(userName).toBe('Alice');
            expect(userAge).toBe(30);
        });

        test('nested destructuring', () => {
            const data = {
                user: {
                    name: 'Bob',
                    address: {
                        city: 'NYC',
                        zip: '10001',
                    },
                },
            };

            const {
                user: {
                    name,
                    address: { city },
                },
            } = data;

            expect(name).toBe('Bob');
            expect(city).toBe('NYC');
        });

        test('function parameter destructuring', () => {
            type Point = { x: number; y: number };

            const distance = ({ x, y }: Point): number => {
                return Math.sqrt(x * x + y * y);
            };

            expect(distance({ x: 3, y: 4 })).toBe(5);
        });

        test('destructuring with rest', () => {
            const obj = { a: 1, b: 2, c: 3, d: 4 };

            const { a, b, ...rest } = obj;
            expect(a).toBe(1);
            expect(b).toBe(2);
            expect(rest).toEqual({ c: 3, d: 4 });
        });
    });

    describe('Spread Operator', () => {
        test('spread in arrays', () => {
            const arr1 = [1, 2, 3];
            const arr2 = [4, 5, 6];

            const combined = [...arr1, ...arr2];
            expect(combined).toEqual([1, 2, 3, 4, 5, 6]);

            // Copy array
            const copy = [...arr1];
            expect(copy).toEqual([1, 2, 3]);
            expect(copy).not.toBe(arr1); // Different reference
        });

        test('spread in objects', () => {
            const obj1 = { a: 1, b: 2 };
            const obj2 = { c: 3, d: 4 };

            const combined = { ...obj1, ...obj2 };
            expect(combined).toEqual({ a: 1, b: 2, c: 3, d: 4 });

            // Override properties
            const overridden = { ...obj1, b: 10 };
            expect(overridden).toEqual({ a: 1, b: 10 });
        });

        test('spread in function calls', () => {
            const sum = (a: number, b: number, c: number): number => a + b + c;

            const numbers = [1, 2, 3] as const;
            expect(sum(...numbers)).toBe(6);
        });
    });

    describe('Async/Await & Promises', () => {
        test('basic Promise', async () => {
            const delay = (ms: number): Promise<string> => {
                return new Promise((resolve) => {
                    setTimeout(() => resolve('done'), ms);
                });
            };

            const result = await delay(10);
            expect(result).toBe('done');
        });

        test('async function returns Promise', async () => {
            const fetchUser = async (id: number): Promise<{ id: number; name: string }> => {
                return { id, name: 'Alice' };
            };

            const user = await fetchUser(1);
            expect(user.name).toBe('Alice');
        });

        test('error handling with async/await', async () => {
            const failingOperation = async (): Promise<string> => {
                throw new Error('Operation failed');
            };

            try {
                await failingOperation();
            } catch (error) {
                expect(error).toBeInstanceOf(Error);
                if (error instanceof Error) {
                    expect(error.message).toBe('Operation failed');
                }
            }
        });

        test('Promise.all for parallel operations', async () => {
            const operation1 = async (): Promise<number> => 1;
            const operation2 = async (): Promise<number> => 2;
            const operation3 = async (): Promise<number> => 3;

            const results = await Promise.all([operation1(), operation2(), operation3()]);
            expect(results).toEqual([1, 2, 3]);
        });

        test('Promise.race for first completion', async () => {
            const slow = async (): Promise<string> => {
                await new Promise((resolve) => setTimeout(resolve, 100));
                return 'slow';
            };

            const fast = async (): Promise<string> => {
                await new Promise((resolve) => setTimeout(resolve, 10));
                return 'fast';
            };

            const result = await Promise.race([slow(), fast()]);
            expect(result).toBe('fast');
        });

        test('Promise.allSettled for all results', async () => {
            const success = async (): Promise<number> => 42;
            const failure = async (): Promise<number> => {
                throw new Error('Failed');
            };

            const results = await Promise.allSettled([success(), failure()]);

            expect(results[0].status).toBe('fulfilled');
            if (results[0].status === 'fulfilled') {
                expect(results[0].value).toBe(42);
            }

            expect(results[1].status).toBe('rejected');
            if (results[1].status === 'rejected') {
                expect(results[1].reason).toBeInstanceOf(Error);
            }
        });
    });

    describe('Type Narrowing Techniques', () => {
        test('truthiness narrowing', () => {
            const process = (value: string | null): string => {
                if (value) {
                    // value is string here
                    return value.toUpperCase();
                }
                return 'NULL';
            };

            expect(process('hello')).toBe('HELLO');
            expect(process(null)).toBe('NULL');
        });

        test('equality narrowing', () => {
            const compare = (x: string | number, y: string | boolean): boolean => {
                if (x === y) {
                    // x and y are both string here
                    return true;
                }
                return false;
            };

            expect(compare('test', 'test')).toBe(true);
            expect(compare(5, true)).toBe(false);
        });

        test('discriminated unions', () => {
            type Shape =
                | { kind: 'circle'; radius: number }
                | { kind: 'rectangle'; width: number; height: number }
                | { kind: 'square'; size: number };

            const area = (shape: Shape): number => {
                switch (shape.kind) {
                    case 'circle':
                        return Math.PI * shape.radius ** 2;
                    case 'rectangle':
                        return shape.width * shape.height;
                    case 'square':
                        return shape.size ** 2;
                }
            };

            expect(area({ kind: 'circle', radius: 5 })).toBeCloseTo(78.54);
            expect(area({ kind: 'rectangle', width: 4, height: 5 })).toBe(20);
            expect(area({ kind: 'square', size: 4 })).toBe(16);
        });

        test('array.isArray narrowing', () => {
            const process = (value: string | string[]): number => {
                if (Array.isArray(value)) {
                    return value.length;
                }
                return value.length;
            };

            expect(process('hello')).toBe(5);
            expect(process(['a', 'b', 'c'])).toBe(3);
        });
    });

    describe('Modules & Exports', () => {
        test('named exports and imports', () => {
            // In a real file: export const add = ...
            // In another file: import { add } from './math'

            const add = (a: number, b: number): number => a + b;
            const subtract = (a: number, b: number): number => a - b;

            expect(add(2, 3)).toBe(5);
            expect(subtract(5, 2)).toBe(3);
        });

        test('default export pattern', () => {
            // In a real file: export default class Calculator
            // In another file: import Calculator from './calculator'

            class Calculator {
                add(a: number, b: number): number {
                    return a + b;
                }
            }

            const calc = new Calculator();
            expect(calc.add(2, 3)).toBe(5);
        });

        test('namespace imports', () => {
            // In a real file: import * as Math from './math'

            const MathUtils = {
                add: (a: number, b: number): number => a + b,
                multiply: (a: number, b: number): number => a * b,
            };

            expect(MathUtils.add(2, 3)).toBe(5);
            expect(MathUtils.multiply(2, 3)).toBe(6);
        });
    });

    describe('Symbols', () => {
        test('symbol basics - unique identifiers', () => {
            const sym1 = Symbol('key');
            const sym2 = Symbol('key');

            // Symbols are always unique
            expect(sym1 === sym2).toBe(false);
        });

        test('symbols as object keys', () => {
            const ID = Symbol('id');

            const user = {
                name: 'Alice',
                [ID]: 12345,
            };

            expect(user[ID]).toBe(12345);
            expect(user.name).toBe('Alice');

            // Symbols don't appear in Object.keys
            expect(Object.keys(user)).toEqual(['name']);
        });

        test('well-known symbols', () => {
            // Symbol.iterator for making objects iterable
            const range = {
                from: 1,
                to: 5,
                *[Symbol.iterator]() {
                    for (let i = this.from; i <= this.to; i++) {
                        yield i;
                    }
                },
            };

            const numbers = [...range];
            expect(numbers).toEqual([1, 2, 3, 4, 5]);
        });
    });

    describe('Iterators & Generators', () => {
        test('generator function basics', () => {
            function* numberGenerator(): Generator<number> {
                yield 1;
                yield 2;
                yield 3;
            }

            const numbers = [...numberGenerator()];
            expect(numbers).toEqual([1, 2, 3]);
        });

        test('generator with parameters', () => {
            function* range(start: number, end: number): Generator<number> {
                for (let i = start; i <= end; i++) {
                    yield i;
                }
            }

            const numbers = [...range(5, 8)];
            expect(numbers).toEqual([5, 6, 7, 8]);
        });

        test('generator for infinite sequences', () => {
            function* fibonacci(): Generator<number> {
                let [a, b] = [0, 1];
                while (true) {
                    yield a;
                    [a, b] = [b, a + b];
                }
            }

            const gen = fibonacci();
            expect(gen.next().value).toBe(0);
            expect(gen.next().value).toBe(1);
            expect(gen.next().value).toBe(1);
            expect(gen.next().value).toBe(2);
            expect(gen.next().value).toBe(3);
            expect(gen.next().value).toBe(5);
        });

        test('custom iterator', () => {
            class Counter {
                constructor(private max: number) {}

                *[Symbol.iterator](): Generator<number> {
                    for (let i = 0; i < this.max; i++) {
                        yield i;
                    }
                }
            }

            const counter = new Counter(5);
            expect([...counter]).toEqual([0, 1, 2, 3, 4]);
        });
    });

    describe('BigInt for Large Numbers', () => {
        test('BigInt basics', () => {
            const big1 = 9007199254740991n; // Add 'n' suffix
            const big2 = BigInt('9007199254740991');

            expect(big1 === big2).toBe(true);

            // BigInt arithmetic
            const result = big1 + 1n;
            expect(result).toBe(9007199254740992n);
        });

        test('BigInt for very large calculations', () => {
            const factorial = (n: bigint): bigint => {
                if (n <= 1n) return 1n;
                return n * factorial(n - 1n);
            };

            expect(factorial(5n)).toBe(120n);
            expect(factorial(20n)).toBe(2432902008176640000n);
        });

        test('BigInt cannot mix with Number', () => {
            const big = 10n;
            // const invalid = big + 5; // Error: cannot mix BigInt and Number

            const valid = big + 5n;
            expect(valid).toBe(15n);

            // Convert between Number and BigInt
            expect(Number(big)).toBe(10);
            expect(BigInt(10)).toBe(10n);
        });
    });

    describe('Important Utility Patterns', () => {
        test('assertNever for exhaustive checks', () => {
            type Action = { type: 'add'; value: number } | { type: 'subtract'; value: number };

            const assertNever = (x: never): never => {
                throw new Error(`Unexpected value: ${x}`);
            };

            const process = (action: Action): number => {
                switch (action.type) {
                    case 'add':
                        return action.value;
                    case 'subtract':
                        return -action.value;
                    default:
                        return assertNever(action); // TypeScript error if we miss a case
                }
            };

            expect(process({ type: 'add', value: 5 })).toBe(5);
            expect(process({ type: 'subtract', value: 3 })).toBe(-3);
        });

        test('branded types for type safety', () => {
            type UserId = string & { readonly brand: unique symbol };
            type ProductId = string & { readonly brand: unique symbol };

            const createUserId = (id: string): UserId => id as UserId;
            const createProductId = (id: string): ProductId => id as ProductId;

            const userId = createUserId('user-123');
            const productId = createProductId('prod-456');

            // Type system prevents mixing IDs
            // const invalid: UserId = productId; // Error

            expect(userId).toBe('user-123');
            expect(productId).toBe('prod-456');
        });

        test('using type predicate for filtering', () => {
            const isNumber = (value: unknown): value is number => {
                return typeof value === 'number';
            };

            const mixed = [1, 'two', 3, 'four', 5];
            const numbers = mixed.filter(isNumber);

            // TypeScript knows numbers is number[]
            expect(numbers).toEqual([1, 3, 5]);
        });
    });
});
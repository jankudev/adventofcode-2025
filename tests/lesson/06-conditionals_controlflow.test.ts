import { describe, test, expect } from 'vitest';

describe('Lesson 8: Control Flow & Iteration', () => {
    describe('Conditionals - if/else', () => {
        test('basic if statement', () => {
            const checkNumber = (n: number): string => {
                if (n > 0) {
                    return 'positive';
                }
                return 'not positive';
            };

            expect(checkNumber(5)).toBe('positive');
            expect(checkNumber(-3)).toBe('not positive');
            expect(checkNumber(0)).toBe('not positive');
        });

        test('if-else statement', () => {
            const checkNumber = (n: number): string => {
                if (n > 0) {
                    return 'positive';
                } else {
                    return 'not positive';
                }
            };

            expect(checkNumber(5)).toBe('positive');
            expect(checkNumber(-3)).toBe('not positive');
        });

        test('if-else if-else chain', () => {
            const categorizeNumber = (n: number): string => {
                if (n > 0) {
                    return 'positive';
                } else if (n < 0) {
                    return 'negative';
                } else {
                    return 'zero';
                }
            };

            expect(categorizeNumber(5)).toBe('positive');
            expect(categorizeNumber(-3)).toBe('negative');
            expect(categorizeNumber(0)).toBe('zero');
        });

        test('nested if statements', () => {
            const checkRange = (n: number): string => {
                if (n >= 0) {
                    if (n <= 10) {
                        return 'low';
                    } else if (n <= 50) {
                        return 'medium';
                    } else {
                        return 'high';
                    }
                } else {
                    return 'negative';
                }
            };

            expect(checkRange(5)).toBe('low');
            expect(checkRange(30)).toBe('medium');
            expect(checkRange(100)).toBe('high');
            expect(checkRange(-5)).toBe('negative');
        });

        test('logical operators in conditions', () => {
            const checkAge = (age: number, hasPermission: boolean): boolean => {
                // AND operator
                if (age >= 18 && hasPermission) {
                    return true;
                }
                return false;
            };

            const checkAccess = (isAdmin: boolean, isOwner: boolean): boolean => {
                // OR operator
                if (isAdmin || isOwner) {
                    return true;
                }
                return false;
            };

            const checkInvalid = (value: number): boolean => {
                // NOT operator
                if (!(value > 0 && value < 100)) {
                    return true;
                }
                return false;
            };

            expect(checkAge(20, true)).toBe(true);
            expect(checkAge(20, false)).toBe(false);
            expect(checkAge(16, true)).toBe(false);

            expect(checkAccess(true, false)).toBe(true);
            expect(checkAccess(false, true)).toBe(true);
            expect(checkAccess(false, false)).toBe(false);

            expect(checkInvalid(50)).toBe(false);
            expect(checkInvalid(150)).toBe(true);
        });
    });

    describe('Ternary Operator', () => {
        test('basic ternary', () => {
            const getStatus = (isActive: boolean): string =>
                isActive ? 'active' : 'inactive';

            expect(getStatus(true)).toBe('active');
            expect(getStatus(false)).toBe('inactive');
        });

        test('nested ternary (use sparingly)', () => {
            const categorize = (n: number): string =>
                n > 0 ? 'positive' : n < 0 ? 'negative' : 'zero';

            expect(categorize(5)).toBe('positive');
            expect(categorize(-3)).toBe('negative');
            expect(categorize(0)).toBe('zero');
        });

        test('ternary in expressions', () => {
            const numbers = [1, 2, 3, 4, 5];
            const labels = numbers.map((n) => (n % 2 === 0 ? 'even' : 'odd'));

            expect(labels).toEqual(['odd', 'even', 'odd', 'even', 'odd']);
        });
    });

    describe('Switch Statement', () => {
        test('basic switch', () => {
            const getDayType = (day: number): string => {
                switch (day) {
                    case 0:
                    case 6:
                        return 'weekend';
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                        return 'weekday';
                    default:
                        return 'invalid';
                }
            };

            expect(getDayType(0)).toBe('weekend');
            expect(getDayType(1)).toBe('weekday');
            expect(getDayType(6)).toBe('weekend');
            expect(getDayType(7)).toBe('invalid');
        });

        test('switch with string cases', () => {
            const getResponse = (command: string): string => {
                switch (command) {
                    case 'start':
                        return 'Starting...';
                    case 'stop':
                        return 'Stopping...';
                    case 'restart':
                        return 'Restarting...';
                    default:
                        return 'Unknown command';
                }
            };

            expect(getResponse('start')).toBe('Starting...');
            expect(getResponse('stop')).toBe('Stopping...');
            expect(getResponse('unknown')).toBe('Unknown command');
        });

        test('switch with type narrowing', () => {
            type Status =
                | { type: 'loading' }
                | { type: 'success'; data: string }
                | { type: 'error'; message: string };

            const handleStatus = (status: Status): string => {
                switch (status.type) {
                    case 'loading':
                        return 'Loading...';
                    case 'success':
                        return `Success: ${status.data}`;
                    case 'error':
                        return `Error: ${status.message}`;
                }
            };

            expect(handleStatus({ type: 'loading' })).toBe('Loading...');
            expect(handleStatus({ type: 'success', data: 'Done' })).toBe(
                'Success: Done'
            );
            expect(handleStatus({ type: 'error', message: 'Failed' })).toBe(
                'Error: Failed'
            );
        });
    });

    describe('For Loops', () => {
        test('traditional for loop', () => {
            const result: number[] = [];

            for (let i = 0; i < 5; i++) {
                result.push(i);
            }

            expect(result).toEqual([0, 1, 2, 3, 4]);
        });

        test('for loop with step', () => {
            const evens: number[] = [];

            for (let i = 0; i <= 10; i += 2) {
                evens.push(i);
            }

            expect(evens).toEqual([0, 2, 4, 6, 8, 10]);
        });

        test('for loop backwards', () => {
            const countdown: number[] = [];

            for (let i = 5; i >= 0; i--) {
                countdown.push(i);
            }

            expect(countdown).toEqual([5, 4, 3, 2, 1, 0]);
        });

        test('nested for loops (grid iteration)', () => {
            const grid: number[][] = [];

            for (let row = 0; row < 3; row++) {
                grid[row] = [];
                for (let col = 0; col < 3; col++) {
                    grid[row][col] = row * 3 + col;
                }
            }

            expect(grid).toEqual([
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8],
            ]);
        });

        test('for loop with break', () => {
            const findFirst = (numbers: number[], target: number): number => {
                for (let i = 0; i < numbers.length; i++) {
                    if (numbers[i] === target) {
                        return i;
                    }
                }
                return -1;
            };

            expect(findFirst([1, 2, 3, 4, 5], 3)).toBe(2);
            expect(findFirst([1, 2, 3, 4, 5], 6)).toBe(-1);
        });

        test('for loop with continue', () => {
            const getEvens = (numbers: number[]): number[] => {
                const result: number[] = [];

                for (let i = 0; i < numbers.length; i++) {
                    if (numbers[i] % 2 !== 0) {
                        continue; // Skip odd numbers
                    }
                    result.push(numbers[i]);
                }

                return result;
            };

            expect(getEvens([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
        });
    });

    describe('For-of Loop', () => {
        test('iterate over array', () => {
            const numbers = [1, 2, 3, 4, 5];
            const doubled: number[] = [];

            for (const num of numbers) {
                doubled.push(num * 2);
            }

            expect(doubled).toEqual([2, 4, 6, 8, 10]);
        });

        test('iterate over string', () => {
            const word = 'hello';
            const chars: string[] = [];

            for (const char of word) {
                chars.push(char);
            }

            expect(chars).toEqual(['h', 'e', 'l', 'l', 'o']);
        });

        test('iterate with entries', () => {
            const fruits = ['apple', 'banana', 'cherry'];
            const indexed: string[] = [];

            for (const [index, fruit] of fruits.entries()) {
                indexed.push(`${index}: ${fruit}`);
            }

            expect(indexed).toEqual(['0: apple', '1: banana', '2: cherry']);
        });

        test('iterate over Set', () => {
            const set = new Set([1, 2, 3, 2, 1]);
            const values: number[] = [];

            for (const value of set) {
                values.push(value);
            }

            expect(values).toEqual([1, 2, 3]);
        });

        test('iterate over Map', () => {
            const map = new Map([
                ['a', 1],
                ['b', 2],
                ['c', 3],
            ]);
            const entries: string[] = [];

            for (const [key, value] of map) {
                entries.push(`${key}=${value}`);
            }

            expect(entries).toEqual(['a=1', 'b=2', 'c=3']);
        });
    });

    describe('For-in Loop (Object Properties)', () => {
        test('iterate over object keys', () => {
            const obj = { a: 1, b: 2, c: 3 };
            const keys: string[] = [];

            for (const key in obj) {
                keys.push(key);
            }

            expect(keys).toEqual(['a', 'b', 'c']);
        });

        test('iterate over object with values', () => {
            const scores = { alice: 95, bob: 87, charlie: 92 };
            const results: string[] = [];

            for (const name in scores) {
                results.push(`${name}: ${scores[name as keyof typeof scores]}`);
            }

            expect(results).toEqual(['alice: 95', 'bob: 87', 'charlie: 92']);
        });

        test('for-in vs for-of with arrays (prefer for-of)', () => {
            const arr = [10, 20, 30];

            // for-in gives indices (avoid for arrays)
            const indices: string[] = [];
            for (const index in arr) {
                indices.push(index);
            }
            expect(indices).toEqual(['0', '1', '2']); // Strings!

            // for-of gives values (preferred)
            const values: number[] = [];
            for (const value of arr) {
                values.push(value);
            }
            expect(values).toEqual([10, 20, 30]);
        });
    });

    describe('While Loops', () => {
        test('basic while loop', () => {
            let count = 0;
            const numbers: number[] = [];

            while (count < 5) {
                numbers.push(count);
                count++;
            }

            expect(numbers).toEqual([0, 1, 2, 3, 4]);
        });

        test('while loop with condition check', () => {
            const findSum = (target: number): number[] => {
                const result: number[] = [];
                let sum = 0;
                let current = 1;

                while (sum < target) {
                    result.push(current);
                    sum += current;
                    current++;
                }

                return result;
            };

            expect(findSum(10)).toEqual([1, 2, 3, 4]);
            expect(findSum(15)).toEqual([1, 2, 3, 4, 5]);
        });

        test('while loop with break', () => {
            const findFirstDivisible = (numbers: number[], divisor: number): number | null => {
                let i = 0;

                while (i < numbers.length) {
                    if (numbers[i] % divisor === 0) {
                        return numbers[i];
                    }
                    i++;
                }

                return null;
            };

            expect(findFirstDivisible([1, 3, 5, 8, 10], 2)).toBe(8);
            expect(findFirstDivisible([1, 3, 5, 7], 2)).toBeNull();
        });
    });

    describe('Do-While Loops', () => {
        test('basic do-while (executes at least once)', () => {
            let count = 0;
            const numbers: number[] = [];

            do {
                numbers.push(count);
                count++;
            } while (count < 5);

            expect(numbers).toEqual([0, 1, 2, 3, 4]);
        });

        test('do-while executes even when condition is false', () => {
            let value = 10;
            let executed = false;

            do {
                executed = true;
                value++;
            } while (value < 5); // Condition is false from start

            expect(executed).toBe(true);
            expect(value).toBe(11);
        });
    });

    describe('Loop Control - Break & Continue', () => {
        test('break exits loop early', () => {
            const findIndex = (arr: number[], target: number): number => {
                for (let i = 0; i < arr.length; i++) {
                    if (arr[i] === target) {
                        return i;
                    }
                }
                return -1;
            };

            expect(findIndex([1, 2, 3, 4, 5], 3)).toBe(2);
        });

        test('continue skips current iteration', () => {
            const sumEvens = (numbers: number[]): number => {
                let sum = 0;

                for (const num of numbers) {
                    if (num % 2 !== 0) {
                        continue; // Skip odd numbers
                    }
                    sum += num;
                }

                return sum;
            };

            expect(sumEvens([1, 2, 3, 4, 5, 6])).toBe(12); // 2 + 4 + 6
        });

        test('labeled break for nested loops', () => {
            const findInGrid = (grid: number[][], target: number): [number, number] | null => {
                outer: for (let row = 0; row < grid.length; row++) {
                    for (let col = 0; col < grid[row].length; col++) {
                        if (grid[row][col] === target) {
                            return [row, col];
                        }
                    }
                }
                return null;
            };

            const grid = [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
            ];

            expect(findInGrid(grid, 5)).toEqual([1, 1]);
            expect(findInGrid(grid, 10)).toBeNull();
        });
    });

    describe('Short-circuit Evaluation', () => {
        test('logical AND short-circuit', () => {
            let sideEffect = false;

            const checkAndExecute = (condition: boolean): boolean => {
                return condition && (sideEffect = true);
            };

            expect(checkAndExecute(false)).toBe(false);
            expect(sideEffect).toBe(false); // Never executed

            expect(checkAndExecute(true)).toBe(true);
            expect(sideEffect).toBe(true); // Executed
        });

        test('logical OR short-circuit', () => {
            let callCount = 0;

            const getDefault = (): string => {
                callCount++;
                return 'default';
            };

            const getValue = (value: string | null): string => {
                return value || getDefault();
            };

            expect(getValue('exists')).toBe('exists');
            expect(callCount).toBe(0); // getDefault not called

            expect(getValue(null)).toBe('default');
            expect(callCount).toBe(1); // getDefault called
        });

        test('nullish coalescing (??) vs OR (||)', () => {
            // OR treats 0, false, '' as falsy
            expect(0 || 'default').toBe('default');
            expect(false || 'default').toBe('default');
            expect('' || 'default').toBe('default');

            // Nullish coalescing only for null/undefined
            expect(0 ?? 'default').toBe(0);
            expect(false ?? 'default').toBe(false);
            expect('' ?? 'default').toBe('');
            expect(null ?? 'default').toBe('default');
            expect(undefined ?? 'default').toBe('default');
        });

        test('optional chaining (?.)', () => {
            type User = { name: string; address?: { city: string } };

            const getCity = (user: User | null): string | undefined => {
                return user?.address?.city;
            };

            expect(getCity({ name: 'Alice', address: { city: 'NYC' } })).toBe('NYC');
            expect(getCity({ name: 'Bob' })).toBeUndefined();
            expect(getCity(null)).toBeUndefined();
        });
    });

    describe('Practical Patterns', () => {
        test('early return pattern (avoid deep nesting)', () => {
            const processValue = (value: number | null): string => {
                if (value === null) {
                    return 'null value';
                }

                if (value < 0) {
                    return 'negative';
                }

                if (value === 0) {
                    return 'zero';
                }

                return 'positive';
            };

            expect(processValue(null)).toBe('null value');
            expect(processValue(-5)).toBe('negative');
            expect(processValue(0)).toBe('zero');
            expect(processValue(5)).toBe('positive');
        });

        test('guard clauses for validation', () => {
            const divide = (a: number, b: number): number => {
                if (b === 0) {
                    throw new Error('Division by zero');
                }

                return a / b;
            };

            expect(divide(10, 2)).toBe(5);
            expect(() => divide(10, 0)).toThrow('Division by zero');
        });

        test('loop accumulation pattern', () => {
            const stats = (numbers: number[]): { sum: number; min: number; max: number } => {
                if (numbers.length === 0) {
                    throw new Error('Empty array');
                }

                let sum = 0;
                let min = numbers[0];
                let max = numbers[0];

                for (const num of numbers) {
                    sum += num;
                    if (num < min) min = num;
                    if (num > max) max = num;
                }

                return { sum, min, max };
            };

            expect(stats([1, 2, 3, 4, 5])).toEqual({ sum: 15, min: 1, max: 5 });
        });
    });
});
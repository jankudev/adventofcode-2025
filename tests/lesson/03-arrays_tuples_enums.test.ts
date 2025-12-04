import { describe, test, expect } from 'vitest';

describe('Lesson 3: Arrays, Tuples & Enums', () => {
    describe('Arrays', () => {
        test('array basic syntax and type annotations', () => {
            // Two equivalent syntaxes
            const numbers1: number[] = [1, 2, 3, 4, 5];
            const numbers2: Array<number> = [1, 2, 3, 4, 5];

            const strings: string[] = ['hello', 'world'];
            const booleans: boolean[] = [true, false, true];

            expect(numbers1).toEqual([1, 2, 3, 4, 5]);
            expect(strings.length).toBe(2);
            expect(booleans[0]).toBe(true);
        });

        test('array type inference', () => {
            const numbers = [1, 2, 3]; // inferred as number[]
            const mixed = [1, 'two', true]; // inferred as (string | number | boolean)[]
            const empty: string[] = []; // explicit type needed for empty arrays

            expect(numbers).toEqual([1, 2, 3]);
            expect(mixed.length).toBe(3);
            expect(empty).toEqual([]);
        });

        test('common array methods', () => {
            const numbers = [1, 2, 3, 4, 5];

            // Map - transform each element
            const doubled = numbers.map((n) => n * 2);
            expect(doubled).toEqual([2, 4, 6, 8, 10]);

            // Filter - keep elements that match condition
            const evens = numbers.filter((n) => n % 2 === 0);
            expect(evens).toEqual([2, 4]);

            // Reduce - accumulate to single value
            const sum = numbers.reduce((acc, n) => acc + n, 0);
            expect(sum).toBe(15);

            // Find - first element matching condition
            const found = numbers.find((n) => n > 3);
            expect(found).toBe(4);

            // Some - at least one matches
            const hasEven = numbers.some((n) => n % 2 === 0);
            expect(hasEven).toBe(true);

            // Every - all match
            const allPositive = numbers.every((n) => n > 0);
            expect(allPositive).toBe(true);
        });

        test('array of objects', () => {
            type User = { id: number; name: string; active: boolean };

            const users: User[] = [
                { id: 1, name: 'Alice', active: true },
                { id: 2, name: 'Bob', active: false },
                { id: 3, name: 'Charlie', active: true },
            ];

            const activeUsers = users.filter((u) => u.active);
            const userNames = users.map((u) => u.name);
            const user = users.find((u) => u.id === 2);

            expect(activeUsers.length).toBe(2);
            expect(userNames).toEqual(['Alice', 'Bob', 'Charlie']);
            expect(user?.name).toBe('Bob');
        });

        test('readonly arrays', () => {
            const numbers: readonly number[] = [1, 2, 3];
            // Alternative syntax: ReadonlyArray<number>

            expect(numbers[0]).toBe(1);
            // numbers.push(4); // TypeScript error: push doesn't exist on readonly
            // numbers[0] = 10; // TypeScript error: cannot assign to readonly

            // To modify, create a new array
            const newNumbers = [...numbers, 4];
            expect(newNumbers).toEqual([1, 2, 3, 4]);
        });

        test('multidimensional arrays', () => {
            const matrix: number[][] = [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
            ];

            expect(matrix[0][0]).toBe(1);
            expect(matrix[1][2]).toBe(6);
            expect(matrix[2][1]).toBe(8);

            // Flatten
            const flattened = matrix.flat();
            expect(flattened).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        });
    });

    describe('Tuples', () => {
        test('tuple basics - fixed length and types', () => {
            // Tuple: array with fixed length and specific types at each position
            type Coordinate = [number, number];
            type RGB = [number, number, number];

            const point: Coordinate = [10, 20];
            const color: RGB = [255, 128, 0];

            expect(point[0]).toBe(10);
            expect(point[1]).toBe(20);
            expect(color).toEqual([255, 128, 0]);

            // Tuples have fixed length in type system
            // const invalid: Coordinate = [10]; // Error: missing element
            // const invalid2: Coordinate = [10, 20, 30]; // Error: too many elements
        });

        test('tuples with different types', () => {
            type User = [string, number, boolean]; // [name, age, active]

            const user: User = ['Alice', 30, true];

            const [name, age, active] = user; // Destructuring

            expect(name).toBe('Alice');
            expect(age).toBe(30);
            expect(active).toBe(true);
        });

        test('tuples with optional and rest elements', () => {
            // Optional elements
            type Response = [number, string, string?]; // status, message, optional details

            const response1: Response = [200, 'OK'];
            const response2: Response = [404, 'Not Found', 'Resource missing'];

            expect(response1.length).toBe(2);
            expect(response2.length).toBe(3);

            // Rest elements
            type StringNumberBooleans = [string, number, ...boolean[]];

            const data1: StringNumberBooleans = ['test', 42];
            const data2: StringNumberBooleans = ['test', 42, true, false, true];

            expect(data1.length).toBe(2);
            expect(data2.length).toBe(5);
        });

        test('readonly tuples', () => {
            type Point = readonly [number, number];

            const point: Point = [10, 20];

            expect(point[0]).toBe(10);
            // point[0] = 30; // TypeScript error: readonly
            // point.push(30); // TypeScript error: readonly
        });

        test('practical tuple use - function returns', () => {
            const divideWithRemainder = (
                dividend: number,
                divisor: number
            ): [number, number] => {
                const quotient = Math.floor(dividend / divisor);
                const remainder = dividend % divisor;
                return [quotient, remainder];
            };

            const [quotient, remainder] = divideWithRemainder(17, 5);

            expect(quotient).toBe(3);
            expect(remainder).toBe(2);
        });

        test('tuples vs arrays - when to use tuples', () => {
            // Use arrays when: all elements are same type, variable length
            const scores: number[] = [85, 90, 78, 92];

            // Use tuples when: fixed structure, different types at positions
            type ParseResult = [boolean, string | number]; // [success, value or error]

            const parseNumber = (input: string): ParseResult => {
                const num = parseInt(input, 10);
                if (isNaN(num)) {
                    return [false, 'Invalid number'];
                }
                return [true, num];
            };

            const [success, result] = parseNumber('123');
            expect(success).toBe(true);
            expect(result).toBe(123);

            const [failed, error] = parseNumber('abc');
            expect(failed).toBe(false);
            expect(error).toBe('Invalid number');
        });
    });

    describe('Enums', () => {
        test('numeric enums - basic usage', () => {
            enum Direction {
                North, // 0
                East, // 1
                South, // 2
                West, // 3
            }

            const move = (direction: Direction): string => {
                switch (direction) {
                    case Direction.North:
                        return 'Moving North';
                    case Direction.East:
                        return 'Moving East';
                    case Direction.South:
                        return 'Moving South';
                    case Direction.West:
                        return 'Moving West';
                }
            };

            expect(Direction.North).toBe(0);
            expect(Direction.East).toBe(1);
            expect(move(Direction.North)).toBe('Moving North');
        });

        test('numeric enums with custom values', () => {
            enum HttpStatus {
                OK = 200,
                Created = 201,
                BadRequest = 400,
                Unauthorized = 401,
                NotFound = 404,
                ServerError = 500,
            }

            const isSuccess = (status: HttpStatus): boolean => {
                return status >= 200 && status < 300;
            };

            expect(HttpStatus.OK).toBe(200);
            expect(isSuccess(HttpStatus.OK)).toBe(true);
            expect(isSuccess(HttpStatus.NotFound)).toBe(false);
        });

        test('string enums - recommended for most cases', () => {
            enum LogLevel {
                Debug = 'DEBUG',
                Info = 'INFO',
                Warning = 'WARNING',
                Error = 'ERROR',
            }

            const log = (level: LogLevel, message: string): string => {
                return `[${level}] ${message}`;
            };

            expect(LogLevel.Info).toBe('INFO');
            expect(log(LogLevel.Error, 'Something failed')).toBe(
                '[ERROR] Something failed'
            );
        });

        test('const enums - completely removed at runtime', () => {
            const enum Color {
                Red = 'RED',
                Green = 'GREEN',
                Blue = 'BLUE',
            }

            const favorite: Color = Color.Blue;

            // const enums are inlined during compilation
            // Color.Blue becomes just 'BLUE' in JavaScript
            expect(favorite).toBe('BLUE');
        });

        test('enums vs union types - when to use what', () => {
            // Enum: when you need a named set of constants
            enum Status {
                Pending = 'PENDING',
                InProgress = 'IN_PROGRESS',
                Completed = 'COMPLETED',
            }

            // Union type: simpler, no runtime overhead, preferred for most cases
            type StatusUnion = 'pending' | 'in_progress' | 'completed';

            const processWithEnum = (status: Status): string => {
                return `Processing: ${status}`;
            };

            const processWithUnion = (status: StatusUnion): string => {
                return `Processing: ${status}`;
            };

            expect(processWithEnum(Status.Pending)).toBe('Processing: PENDING');
            expect(processWithUnion('pending')).toBe('Processing: pending');
        });

        test('enum iteration and reverse mapping (numeric only)', () => {
            enum Size {
                Small = 1,
                Medium = 2,
                Large = 3,
            }

            // Numeric enums have reverse mapping
            expect(Size[1]).toBe('Small');
            expect(Size[2]).toBe('Medium');

            // Get all enum values
            const sizes = Object.values(Size).filter(
                (v) => typeof v === 'number'
            ) as number[];
            expect(sizes).toEqual([1, 2, 3]);

            // Get all enum keys
            const sizeNames = Object.keys(Size).filter((k) => isNaN(Number(k)));
            expect(sizeNames).toEqual(['Small', 'Medium', 'Large']);
        });
    });

    describe('Practical Patterns', () => {
        test('array of tuples', () => {
            type KeyValue = [string, number];
            const scores: KeyValue[] = [
                ['Alice', 95],
                ['Bob', 87],
                ['Charlie', 92],
            ];

            const topScore = scores.reduce(
                (max, [, score]) => Math.max(max, score),
                0
            );
            const names = scores.map(([name]) => name);

            expect(topScore).toBe(95);
            expect(names).toEqual(['Alice', 'Bob', 'Charlie']);
        });

        test('enum as object keys', () => {
            enum Permission {
                Read = 'READ',
                Write = 'WRITE',
                Delete = 'DELETE',
            }

            type PermissionMap = Record<Permission, boolean>;

            const userPermissions: PermissionMap = {
                [Permission.Read]: true,
                [Permission.Write]: true,
                [Permission.Delete]: false,
            };

            expect(userPermissions[Permission.Read]).toBe(true);
            expect(userPermissions[Permission.Delete]).toBe(false);
        });

        test('combining arrays with type guards', () => {
            type Success = { status: 'success'; data: number };
            type Failure = { status: 'error'; message: string };
            type Result = Success | Failure;

            const results: Result[] = [
                { status: 'success', data: 42 },
                { status: 'error', message: 'Failed' },
                { status: 'success', data: 100 },
            ];

            const successes = results.filter(
                (r): r is Success => r.status === 'success'
            );
            const total = successes.reduce((sum, r) => sum + r.data, 0);

            expect(successes.length).toBe(2);
            expect(total).toBe(142);
        });
    });
});
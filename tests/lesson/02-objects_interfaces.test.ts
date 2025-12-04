import { describe, test, expect } from 'vitest';

describe('Lesson 2: Objects, Interfaces & Type Aliases', () => {
    describe('Object Literals', () => {
        test('basic object with explicit types', () => {
            const point: { x: number; y: number } = { x: 10, y: 20 };

            expect(point.x).toBe(10);
            expect(point.y).toBe(20);
        });

        test('objects can have optional properties', () => {
            const user: { name: string; age?: number } = { name: 'Alice' };

            expect(user.name).toBe('Alice');
            expect(user.age).toBeUndefined();

            const userWithAge: { name: string; age?: number } = {
                name: 'Bob',
                age: 30,
            };
            expect(userWithAge.age).toBe(30);
        });

        test('readonly properties cannot be modified', () => {
            const config: { readonly apiKey: string; timeout: number } = {
                apiKey: 'secret123',
                timeout: 5000,
            };

            expect(config.apiKey).toBe('secret123');
            // config.apiKey = 'new'; // TypeScript error: Cannot assign to 'apiKey'
            config.timeout = 3000; // This is allowed
            expect(config.timeout).toBe(3000);
        });
    });

    describe('Type Aliases', () => {
        test('type alias for object shape', () => {
            type Point = { x: number; y: number };

            const calculateDistance = (p1: Point, p2: Point): number => {
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                return Math.sqrt(dx * dx + dy * dy);
            };

            const pointA: Point = { x: 0, y: 0 };
            const pointB: Point = { x: 3, y: 4 };

            expect(calculateDistance(pointA, pointB)).toBe(5);
        });

        test('type alias for union types', () => {
            type Status = 'pending' | 'success' | 'error';
            type Result = { status: Status; message: string };

            const createResult = (status: Status, message: string): Result => ({
                status,
                message,
            });

            const success = createResult('success', 'Operation completed');
            expect(success.status).toBe('success');
            expect(success.message).toBe('Operation completed');

            // const invalid = createResult('invalid', 'test'); // TypeScript error
        });

        test('type alias for primitives', () => {
            type ID = string;
            type Count = number;

            const userId: ID = 'user-123';
            const itemCount: Count = 42;

            expect(userId).toBe('user-123');
            expect(itemCount).toBe(42);
        });
    });

    describe('Interfaces', () => {
        test('interface defines object structure', () => {
            interface User {
                id: string;
                name: string;
                email: string;
            }

            const createUser = (id: string, name: string, email: string): User => ({
                id,
                name,
                email,
            });

            const user = createUser('1', 'Alice', 'alice@example.com');
            expect(user.id).toBe('1');
            expect(user.name).toBe('Alice');
            expect(user.email).toBe('alice@example.com');
        });

        test('interface with optional and readonly properties', () => {
            interface Config {
                readonly host: string;
                port: number;
                debug?: boolean;
            }

            const devConfig: Config = {
                host: 'localhost',
                port: 3000,
                debug: true,
            };

            const prodConfig: Config = {
                host: 'api.example.com',
                port: 443,
            };

            expect(devConfig.debug).toBe(true);
            expect(prodConfig.debug).toBeUndefined();
            // devConfig.host = 'other'; // TypeScript error
        });

        test('interface extension', () => {
            interface Animal {
                name: string;
                age: number;
            }

            interface Dog extends Animal {
                breed: string;
                bark(): string;
            }

            const myDog: Dog = {
                name: 'Rex',
                age: 5,
                breed: 'Labrador',
                bark: () => 'Woof!',
            };

            expect(myDog.name).toBe('Rex');
            expect(myDog.breed).toBe('Labrador');
            expect(myDog.bark()).toBe('Woof!');
        });

        test('interface with method signatures', () => {
            interface Calculator {
                add(a: number, b: number): number;
                subtract(a: number, b: number): number;
            }

            const calc: Calculator = {
                add: (a, b) => a + b,
                subtract: (a, b) => a - b,
            };

            expect(calc.add(5, 3)).toBe(8);
            expect(calc.subtract(5, 3)).toBe(2);
        });
    });

    describe('Type Aliases vs Interfaces', () => {
        test('interfaces can be merged (declaration merging)', () => {
            interface MergeTest {
                prop1: string;
            }

            interface MergeTest {
                prop2: number;
            }

            const merged: MergeTest = {
                prop1: 'hello',
                prop2: 42,
            };

            expect(merged.prop1).toBe('hello');
            expect(merged.prop2).toBe(42);
        });

        test('type aliases are more flexible with unions', () => {
            type StringOrNumber = string | number;
            type Coordinate = [number, number]; // Tuple

            const id: StringOrNumber = 'user-123';
            const numericId: StringOrNumber = 456;
            const coords: Coordinate = [10, 20];

            expect(id).toBe('user-123');
            expect(numericId).toBe(456);
            expect(coords).toEqual([10, 20]);
        });
    });

    describe('Index Signatures', () => {
        test('object with dynamic keys', () => {
            interface StringMap {
                [key: string]: string;
            }

            const translations: StringMap = {
                hello: 'hola',
                goodbye: 'adiós',
                thanks: 'gracias',
            };

            expect(translations['hello']).toBe('hola');
            expect(translations.goodbye).toBe('adiós');
        });

        test('record utility type', () => {
            type UserRole = 'admin' | 'user' | 'guest';
            type Permissions = Record<UserRole, string[]>;

            const permissions: Permissions = {
                admin: ['read', 'write', 'delete'],
                user: ['read', 'write'],
                guest: ['read'],
            };

            expect(permissions.admin).toContain('delete');
            expect(permissions.guest).not.toContain('write');
        });
    });
});
import { describe, test, expect } from 'vitest';

describe('Lesson 5: TypeScript Utilities & Advanced Types', () => {
    describe('Utility Types - Partial & Required', () => {
        test('Partial - makes all properties optional', () => {
            interface User {
                id: string;
                name: string;
                email: string;
                age: number;
            }

            const updateUser = (
                user: User,
                updates: Partial<User>
            ): User => {
                return { ...user, ...updates };
            };

            const user: User = {
                id: '1',
                name: 'Alice',
                email: 'alice@example.com',
                age: 30,
            };

            const updated = updateUser(user, { age: 31 });

            expect(updated.age).toBe(31);
            expect(updated.name).toBe('Alice');
        });

        test('Required - makes all properties required', () => {
            interface Config {
                host?: string;
                port?: number;
                debug?: boolean;
            }

            const validateConfig = (config: Required<Config>): boolean => {
                // All properties must be present
                return config.host.length > 0 && config.port > 0;
            };

            const fullConfig: Required<Config> = {
                host: 'localhost',
                port: 3000,
                debug: true,
            };

            expect(validateConfig(fullConfig)).toBe(true);
            // const partial: Config = { host: 'localhost' };
            // validateConfig(partial); // Error: missing properties
        });
    });

    describe('Utility Types - Pick & Omit', () => {
        test('Pick - select specific properties', () => {
            interface User {
                id: string;
                name: string;
                email: string;
                password: string;
                role: string;
            }

            type PublicUser = Pick<User, 'id' | 'name' | 'email'>;

            const getPublicUser = (user: User): PublicUser => {
                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                };
            };

            const user: User = {
                id: '1',
                name: 'Alice',
                email: 'alice@example.com',
                password: 'secret',
                role: 'admin',
            };

            const publicUser = getPublicUser(user);

            expect(publicUser.id).toBe('1');
            expect(publicUser.name).toBe('Alice');
            // expect(publicUser.password); // Error: property doesn't exist
        });

        test('Omit - exclude specific properties', () => {
            interface User {
                id: string;
                name: string;
                email: string;
                password: string;
            }

            type UserWithoutPassword = Omit<User, 'password'>;

            const sanitizeUser = (user: User): UserWithoutPassword => {
                const { password, ...rest } = user;
                return rest;
            };

            const user: User = {
                id: '1',
                name: 'Bob',
                email: 'bob@example.com',
                password: 'secret',
            };

            const sanitized = sanitizeUser(user);

            expect(sanitized.name).toBe('Bob');
            expect('password' in sanitized).toBe(false);
        });
    });

    describe('Utility Types - Record & Readonly', () => {
        test('Record - create object type with specific keys', () => {
            type Role = 'admin' | 'user' | 'guest';
            type Permissions = Record<Role, string[]>;

            const permissions: Permissions = {
                admin: ['read', 'write', 'delete'],
                user: ['read', 'write'],
                guest: ['read'],
            };

            expect(permissions.admin).toContain('delete');
            expect(permissions.guest.length).toBe(1);

            // Record with string keys
            type StringMap = Record<string, number>;
            const scores: StringMap = {
                alice: 95,
                bob: 87,
                charlie: 92,
            };

            expect(scores['alice']).toBe(95);
        });

        test('Readonly - make properties immutable', () => {
            interface Point {
                x: number;
                y: number;
            }

            const point: Readonly<Point> = { x: 10, y: 20 };

            expect(point.x).toBe(10);
            // point.x = 30; // Error: readonly property

            // Deep readonly
            type DeepReadonly<T> = {
                readonly [P in keyof T]: T[P] extends object
                    ? DeepReadonly<T[P]>
                    : T[P];
            };

            interface Config {
                server: {
                    host: string;
                    port: number;
                };
            }

            const config: DeepReadonly<Config> = {
                server: {
                    host: 'localhost',
                    port: 3000,
                },
            };

            // config.server.port = 8080; // Error: readonly
            expect(config.server.host).toBe('localhost');
        });
    });

    describe('Utility Types - Extract & Exclude', () => {
        test('Extract - extract types from union', () => {
            type AllTypes = string | number | boolean | null;
            type PrimitiveTypes = Extract<AllTypes, string | number>;

            const value1: PrimitiveTypes = 'hello';
            const value2: PrimitiveTypes = 42;
            // const value3: PrimitiveTypes = true; // Error: boolean not in extracted type

            expect(typeof value1).toBe('string');
            expect(typeof value2).toBe('number');
        });

        test('Exclude - exclude types from union', () => {
            type AllTypes = string | number | boolean | null;
            type NonNullableTypes = Exclude<AllTypes, null>;

            const value1: NonNullableTypes = 'hello';
            const value2: NonNullableTypes = 42;
            const value3: NonNullableTypes = true;
            // const value4: NonNullableTypes = null; // Error: null is excluded

            expect(value1).toBe('hello');
        });

        test('NonNullable - removes null and undefined', () => {
            type MaybeString = string | null | undefined;
            type DefiniteString = NonNullable<MaybeString>;

            const value: DefiniteString = 'hello';
            // const invalid: DefiniteString = null; // Error
            // const invalid2: DefiniteString = undefined; // Error

            expect(value).toBe('hello');
        });
    });

    describe('Utility Types - Return & Parameters', () => {
        test('ReturnType - extract function return type', () => {
            const getUser = () => ({
                id: '1',
                name: 'Alice',
                email: 'alice@example.com',
            });

            type User = ReturnType<typeof getUser>;

            const user: User = {
                id: '2',
                name: 'Bob',
                email: 'bob@example.com',
            };

            expect(user.id).toBe('2');
        });

        test('Parameters - extract function parameter types', () => {
            const createUser = (name: string, age: number, active: boolean) => ({
                name,
                age,
                active,
            });

            type CreateUserParams = Parameters<typeof createUser>;
            // Type is: [string, number, boolean]

            const params: CreateUserParams = ['Alice', 30, true];
            const user = createUser(...params);

            expect(user.name).toBe('Alice');
            expect(user.age).toBe(30);
        });
    });

    describe('Advanced Types - Union Types', () => {
        test('union types basics', () => {
            type Status = 'pending' | 'success' | 'error';
            type ID = string | number;

            const status: Status = 'success';
            const id1: ID = '123';
            const id2: ID = 456;

            expect(status).toBe('success');
            expect(id1).toBe('123');
            expect(id2).toBe(456);
        });

        test('discriminated unions', () => {
            type Success = { status: 'success'; data: string };
            type Error = { status: 'error'; message: string };
            type Loading = { status: 'loading' };

            type Result = Success | Error | Loading;

            const handleResult = (result: Result): string => {
                switch (result.status) {
                    case 'success':
                        return `Data: ${result.data}`;
                    case 'error':
                        return `Error: ${result.message}`;
                    case 'loading':
                        return 'Loading...';
                }
            };

            expect(handleResult({ status: 'success', data: 'Hello' })).toBe(
                'Data: Hello'
            );
            expect(handleResult({ status: 'error', message: 'Failed' })).toBe(
                'Error: Failed'
            );
            expect(handleResult({ status: 'loading' })).toBe('Loading...');
        });
    });

    describe('Advanced Types - Intersection Types', () => {
        test('intersection types combine multiple types', () => {
            type HasName = { name: string };
            type HasAge = { age: number };
            type HasEmail = { email: string };

            type User = HasName & HasAge & HasEmail;

            const user: User = {
                name: 'Alice',
                age: 30,
                email: 'alice@example.com',
            };

            expect(user.name).toBe('Alice');
            expect(user.age).toBe(30);
            expect(user.email).toBe('alice@example.com');
        });

        test('intersection with conflicting types', () => {
            type A = { value: string };
            type B = { value: number };

            // This creates an impossible type (value can't be both string and number)
            type C = A & B;

            // TypeScript will catch this at compile time
            // const impossible: C = { value: 'hello' }; // Error
        });
    });

    describe('Type Guards', () => {
        test('typeof type guard', () => {
            const processValue = (value: string | number): string => {
                if (typeof value === 'string') {
                    return value.toUpperCase();
                } else {
                    return value.toFixed(2);
                }
            };

            expect(processValue('hello')).toBe('HELLO');
            expect(processValue(3.14159)).toBe('3.14');
        });

        test('instanceof type guard', () => {
            class Dog {
                bark(): string {
                    return 'Woof!';
                }
            }

            class Cat {
                meow(): string {
                    return 'Meow!';
                }
            }

            const makeSound = (animal: Dog | Cat): string => {
                if (animal instanceof Dog) {
                    return animal.bark();
                } else {
                    return animal.meow();
                }
            };

            expect(makeSound(new Dog())).toBe('Woof!');
            expect(makeSound(new Cat())).toBe('Meow!');
        });

        test('in operator type guard', () => {
            type Fish = { swim: () => void };
            type Bird = { fly: () => void };

            const move = (animal: Fish | Bird): string => {
                if ('swim' in animal) {
                    return 'Swimming';
                } else {
                    return 'Flying';
                }
            };

            const fish: Fish = { swim: () => {} };
            const bird: Bird = { fly: () => {} };

            expect(move(fish)).toBe('Swimming');
            expect(move(bird)).toBe('Flying');
        });

        test('custom type guard function', () => {
            interface User {
                id: string;
                name: string;
            }

            // Type predicate: value is User
            const isUser = (value: unknown): value is User => {
                return (
                    typeof value === 'object' &&
                    value !== null &&
                    'id' in value &&
                    'name' in value &&
                    typeof (value as User).id === 'string' &&
                    typeof (value as User).name === 'string'
                );
            };

            const processData = (data: unknown): string => {
                if (isUser(data)) {
                    return `User: ${data.name}`;
                }
                return 'Not a user';
            };

            expect(processData({ id: '1', name: 'Alice' })).toBe('User: Alice');
            expect(processData({ name: 'Bob' })).toBe('Not a user');
            expect(processData('hello')).toBe('Not a user');
        });
    });

    describe('Mapped Types', () => {
        test('basic mapped type', () => {
            type Nullable<T> = {
                [P in keyof T]: T[P] | null;
            };

            interface User {
                name: string;
                age: number;
            }

            type NullableUser = Nullable<User>;

            const user: NullableUser = {
                name: 'Alice',
                age: null,
            };

            expect(user.name).toBe('Alice');
            expect(user.age).toBeNull();
        });

        test('mapped type with modifiers', () => {
            type Mutable<T> = {
                -readonly [P in keyof T]: T[P];
            };

            type ReadonlyUser = {
                readonly name: string;
                readonly age: number;
            };

            type MutableUser = Mutable<ReadonlyUser>;

            const user: MutableUser = {
                name: 'Alice',
                age: 30,
            };

            user.age = 31; // Now allowed
            expect(user.age).toBe(31);
        });

        test('custom mapped type - Getters', () => {
            type Getters<T> = {
                [P in keyof T as `get${Capitalize<string & P>}`]: () => T[P];
            };

            interface User {
                name: string;
                age: number;
            }

            type UserGetters = Getters<User>;
            // Results in: { getName: () => string; getAge: () => number }

            const userGetters: UserGetters = {
                getName: () => 'Alice',
                getAge: () => 30,
            };

            expect(userGetters.getName()).toBe('Alice');
            expect(userGetters.getAge()).toBe(30);
        });
    });

    describe('Conditional Types', () => {
        test('basic conditional type', () => {
            type IsString<T> = T extends string ? 'yes' : 'no';

            type Test1 = IsString<string>; // 'yes'
            type Test2 = IsString<number>; // 'no'

            const result1: Test1 = 'yes';
            const result2: Test2 = 'no';

            expect(result1).toBe('yes');
            expect(result2).toBe('no');
        });

        test('conditional type with union distribution', () => {
            type ToArray<T> = T extends unknown ? T[] : never;

            type StringOrNumberArray = ToArray<string | number>;
            // Distributes to: string[] | number[]

            const arr1: StringOrNumberArray = ['hello', 'world'];
            const arr2: StringOrNumberArray = [1, 2, 3];

            expect(arr1).toEqual(['hello', 'world']);
            expect(arr2).toEqual([1, 2, 3]);
        });

        test('infer keyword in conditional types', () => {
            type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

            type Test1 = UnwrapPromise<Promise<string>>; // string
            type Test2 = UnwrapPromise<number>; // number

            const value1: Test1 = 'hello';
            const value2: Test2 = 42;

            expect(value1).toBe('hello');
            expect(value2).toBe(42);
        });
    });

    describe('Template Literal Types', () => {
        test('template literal types', () => {
            type Direction = 'left' | 'right' | 'top' | 'bottom';
            type MarginProperty = `margin-${Direction}`;

            const margin1: MarginProperty = 'margin-left';
            const margin2: MarginProperty = 'margin-top';
            // const invalid: MarginProperty = 'margin-center'; // Error

            expect(margin1).toBe('margin-left');
            expect(margin2).toBe('margin-top');
        });

        test('combining template literals', () => {
            type EventName = 'click' | 'hover' | 'focus';
            type EventHandler = `on${Capitalize<EventName>}`;

            const handler: EventHandler = 'onClick';

            expect(handler).toBe('onClick');
        });
    });

    describe('Practical Utility Patterns', () => {
        test('Result type pattern', () => {
            type Result<T, E = Error> =
                | { success: true; value: T }
                | { success: false; error: E };

            const divide = (a: number, b: number): Result<number, string> => {
                if (b === 0) {
                    return { success: false, error: 'Division by zero' };
                }
                return { success: true, value: a / b };
            };

            const result1 = divide(10, 2);
            const result2 = divide(10, 0);

            expect(result1.success).toBe(true);
            if (result1.success) {
                expect(result1.value).toBe(5);
            }

            expect(result2.success).toBe(false);
            if (!result2.success) {
                expect(result2.error).toBe('Division by zero');
            }
        });

        test('Option/Maybe type pattern', () => {
            type Option<T> = T | null;

            const find = <T>(
                items: T[],
                predicate: (item: T) => boolean
            ): Option<T> => {
                return items.find(predicate) ?? null;
            };

            const numbers = [1, 2, 3, 4, 5];
            const found = find(numbers, (n) => n > 3);
            const notFound = find(numbers, (n) => n > 10);

            expect(found).toBe(4);
            expect(notFound).toBeNull();
        });

        test('builder pattern with types', () => {
            interface User {
                name: string;
                age: number;
                email: string;
            }

            class UserBuilder {
                private user: Partial<User> = {};

                setName(name: string): this {
                    this.user.name = name;
                    return this;
                }

                setAge(age: number): this {
                    this.user.age = age;
                    return this;
                }

                setEmail(email: string): this {
                    this.user.email = email;
                    return this;
                }

                build(): User {
                    if (!this.user.name || !this.user.age || !this.user.email) {
                        throw new Error('Missing required fields');
                    }
                    return this.user as User;
                }
            }

            const user = new UserBuilder()
                .setName('Alice')
                .setAge(30)
                .setEmail('alice@example.com')
                .build();

            expect(user.name).toBe('Alice');
            expect(user.age).toBe(30);
        });
    });
});
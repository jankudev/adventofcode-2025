import {describe, expect, test} from "vitest";
import {
    batteryPackJoltage,
    nBatteriesJoltage,
    nBatteryPackJoltage,
    totalJoltage,
    totalJoltageExtended,
    twoBatteriesJoltage
} from "./solution";

const input = "987654321111111\n" +
    "811111111111119\n" +
    "234234234234278\n" +
    "818181911112111";

describe('Day 3: Lobby', () => {
    describe('Part 1', () => {
        test('basic - joltage calculation', () => {
            expect(twoBatteriesJoltage(1, 1)).toBe(11);
            expect(twoBatteriesJoltage(9, 7)).toBe(97);
            expect(twoBatteriesJoltage(2, 5)).toBe(25);
        });

        test('basic - battery pack joltage calculation', () => {
            expect(batteryPackJoltage("11")).toBe(11);
            expect(batteryPackJoltage("97")).toBe(97);
            expect(batteryPackJoltage("25")).toBe(25);
        })

        test('basic - battery pack joltage calculation - extended', () => {
            expect(batteryPackJoltage("981")).toBe(98);
        })

        test('example - 987654321111111', () => {
           expect(batteryPackJoltage("987654321111111")).toBe(98);
        });

        test('example - 811111111111119', () => {
            expect(batteryPackJoltage("811111111111119")).toBe(89);
        });

        test('example - 234234234234278', () => {
            expect(batteryPackJoltage("234234234234278")).toBe(78);
        });

        test('example - 818181911112111', () => {
            expect(batteryPackJoltage("818181911112111")).toBe(92);
        });

        test('full example', () => {
            expect(totalJoltage(input.split('\n'))).toBe(357)
        })
    });

    describe('Part 2', () => {
        test('basic - joltage calculation', () => {
            expect(nBatteriesJoltage(1, 1)).toBe(11);
            expect(nBatteriesJoltage(1, 2, 3)).toBe(123);
            expect(nBatteriesJoltage(6, 5, 4, 3, 2, 1)).toBe(654321);
        });

        test('basic - battery pack joltage calculation', () => {
            expect(nBatteryPackJoltage("11", 2)).toBe(11);
            expect(nBatteryPackJoltage("123", 2)).toBe(23);
            expect(nBatteryPackJoltage("213", 2)).toBe(23);
            expect(nBatteryPackJoltage("654321", 3)).toBe(654);
            expect(nBatteryPackJoltage("1212121", 3)).toBe(222);
            expect(nBatteryPackJoltage("123321", 4)).toBe(3321);
        })

        test('example - 987654321111111', () => {
            expect(nBatteryPackJoltage("987654321111111", 12)).toBe(987654321111);
        });

        test('example - 811111111111119', () => {
            expect(nBatteryPackJoltage("811111111111119", 12)).toBe(811111111119);
        });

        test('example - 234234234234278', () => {
            expect(nBatteryPackJoltage("234234234234278", 12)).toBe(434234234278);
        });

        test('example - 818181911112111', () => {
            expect(nBatteryPackJoltage("818181911112111", 12)).toBe(888911112111);
        });

        test('full example', () => {
            expect(totalJoltageExtended(input.split('\n'), 12)).toBe(3121910778619)
        })
    });
});
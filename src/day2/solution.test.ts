import {describe, expect, test} from "vitest";
import {getListOfInvalidIds, isInvalidId, isInvalidId_ext, sumOfInvalidIds, sumOfInvalidIds_ext} from "./solution";

const input = "11-22,95-115,998-1012,1188511880-1188511890,222220-222224,\n" +
    "1698522-1698528,446443-446449,38593856-38593862,565653-565659,\n" +
    "824824821-824824827,2121212118-2121212124";

describe('Day 2: Inventory (part 1 & 2)', () => {
    describe('Part 1', () => {
        test('basic invalid IDs', () => {
            expect(isInvalidId(55)).toBe(true);
            expect(isInvalidId(6464)).toBe(true);
            expect(isInvalidId(123123)).toBe(true);
        });
        test('get list of invalid IDs in example input', () => {
            expect(getListOfInvalidIds(input, isInvalidId)).toStrictEqual([11, 22, 99, 1010, 1188511885, 222222, 446446, 38593859]);
        });
        test('sum of invalid IDs in example input', () => {
            expect(sumOfInvalidIds(input)).toBe(1227775554);
        });
    });
    describe('Part 2', () => {
        test('extended invalid IDs', () => {
            expect(isInvalidId_ext(55)).toBe(true);
            expect(isInvalidId_ext(6464)).toBe(true);
            expect(isInvalidId_ext(123123)).toBe(true);
            expect(isInvalidId_ext(111)).toBe(true);
            expect(isInvalidId_ext(2121212121)).toBe(true);
        });
        test('get list of invalid IDs in example input', () => {
            expect(getListOfInvalidIds(input, isInvalidId_ext)).toStrictEqual([11, 22, 99, 111, 999, 1010, 1188511885, 222222, 446446, 38593859, 565656, 824824824, 2121212121]);
        });
        test('sum of invalid IDs in example input', () => {
            expect(sumOfInvalidIds_ext(input)).toBe(4174379265);
        });

    })
});
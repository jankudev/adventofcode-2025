import {describe, expect, test} from "vitest";
import {
    countFreshIngredients,
    countNumbersInRanges,
    loadInput,
    mergingRanges,
    numberInRange,
    Pantry,
    Range
} from "./solution";

const input = '3-5\n' +
    '10-14\n' +
    '16-20\n' +
    '12-18\n' +
    '\n' +
    '1\n' +
    '5\n' +
    '8\n' +
    '11\n' +
    '17\n' +
    '32';

describe('Day 4: Printing department', () => {
    describe('TDD prep', () => {
        test('in range - is not in left', () => {
            expect(numberInRange(1, [3,5])).toBe(false)
        })
        test('in range - is not in right', () => {
            expect(numberInRange(6, [3,5])).toBe(false)
        })
        test('in range - is in in middle', () => {
            expect(numberInRange(4, [3,5])).toBe(true)
        })
        test('in range - is in left edge', () => {
            expect(numberInRange(3, [3,5])).toBe(true)
        })
        test('in range - is in right edge', () => {
            expect(numberInRange(5, [3,5])).toBe(true)
        })

        test('parse input', () => {
            let pantry: Pantry = loadInput("3-5\n\n1")
            expect(pantry.freshIngredientsIds).toEqual([[3, 5]])
            expect(pantry.ingredientsIds).toEqual([1])
        })
    })

    describe('Part 1', () => {
        test('counting - no fresh ingredients', () => {
            let pantry: Pantry = loadInput("3-5\n\n1")
            expect(countFreshIngredients(pantry)).toBe(0)
        })
        test('counting - fresh ingredient', () => {
            let pantry: Pantry = loadInput("3-5\n\n4")
            expect(countFreshIngredients(pantry)).toBe(1)
        })

        test('example', () => {
            let pantry: Pantry = loadInput(input)
            expect(countFreshIngredients(pantry)).toBe(3)
        })
    })

    describe('Part 2', () => {
        test('merging - no overlap', () => {
            let ranges = [[1,3], [4,7]] as Range[]
            expect(mergingRanges(ranges).sort()).toEqual(ranges.sort())
        })

        test('merging - right overlap', () => {
            let ranges = [[1,3], [2,5]] as Range[]
            expect(mergingRanges(ranges).sort()).toEqual([[1,5]].sort())
        })
        test('merging - right overlap (reverse order)', () => {
            let ranges = [[2,5], [1,3]] as Range[]
            expect(mergingRanges(ranges).sort()).toEqual([[1,5]].sort())
        })
        test('merging - inner overla', () => {
            let ranges = [[2,7], [3,4]] as Range[]
            expect(mergingRanges(ranges).sort()).toEqual([[2,7]].sort())
        })

        test('example', () => {
            let ranges = [[3,5], [10,14], [16,20], [12,18]] as Range[]
            let merged = mergingRanges(ranges)
            expect(merged.sort()).toEqual([[3,5], [10,20]].sort())
            expect(countNumbersInRanges(merged)).toBe(14)
        })
    })
});
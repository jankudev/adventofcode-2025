import {describe, expect, test} from "vitest";
import {Cell, markAndCountAccessibleRolls, removeAccessibleFromGrid, removeRolls} from "./solution";

const input = "..@@.@@@@." + "\n" +
    "@@@.@.@.@@" + "\n" +
    "@@@@@.@.@@" + "\n" +
    "@.@@@@..@." + "\n" +
    "@@.@@@@.@@" + "\n" +
    ".@@@@@@@.@" + "\n" +
    ".@.@.@.@@@" + "\n" +
    "@.@@@.@@@@" + "\n" +
    ".@@@@@@@@." + "\n" +
    "@.@.@@@.@.";

describe('Day 4: Printing department', () => {
    describe('TDD prep', () => {
        test('accessible - no node', () => {
            expect(markAndCountAccessibleRolls('.')).toBe(0)
        })
        test('accessible - singe node', () => {
            expect(markAndCountAccessibleRolls('@')).toBe(1)
        })
        test('accessible - 2x1, no node', () => {
            expect(markAndCountAccessibleRolls('..')).toBe(0)
        })
        test('accessible - 2x1, single node', () => {
            expect(markAndCountAccessibleRolls('@.')).toBe(1)
            expect(markAndCountAccessibleRolls('.@')).toBe(1)
        })
        test('accessible - 2x1, all nodes', () => {
            expect(markAndCountAccessibleRolls('@@')).toBe(2)
        })
        test('accessible - 2x2, no node', () => {
            let grid = '..' + '\n' +
                '..'
            expect(markAndCountAccessibleRolls(grid)).toBe(0)
        })
        test('accessible - 2x2, two nodes', () => {
            let grid = '@.' + '\n' +
                '.@'
            expect(markAndCountAccessibleRolls(grid)).toBe(2)
        })
        test('accessible - 2x2, all nodes', () => {
            let grid = '@@' + '\n' +
                '@@'
            expect(markAndCountAccessibleRolls(grid)).toBe(4)
        })
        test('accessible - 3x2, all accessible', () => {
            let grid = '@.@' + '\n' +
                '.@.'
            expect(markAndCountAccessibleRolls(grid)).toBe(3)
        })
        test('accessible - 3x2, first inaccessible', () => {
            let grid = '@@@' + '\n' +
                '@.@'
            expect(markAndCountAccessibleRolls(grid)).toBe(4)
        })
        test('accessible - 3x2, fully surrounded', () => {
            let grid = '@@@' + '\n' +
                '@@@'
            expect(markAndCountAccessibleRolls(grid)).toBe(4)
        })
        test('accessible - 3x3, single inaccessible', () => {
            let grid = '.@.' + '\n' +
                '@@@' + '\n' +
                '.@.'
            expect(markAndCountAccessibleRolls(grid)).toBe(4)
        })
        test('accessible - 3x3, single inaccessible', () => {
            let grid = '@.@' + '\n' +
                '.@.' + '\n' +
                '@.@'
            expect(markAndCountAccessibleRolls(grid)).toBe(4)
        })
        test('accessible - 3x3, full surrounding', () => {
            let grid = '@@@' + '\n' +
                '@@@' + '\n' +
                '@@@'
            expect(markAndCountAccessibleRolls(grid)).toBe(4)
        })

    })

    describe('Part 1', () => {
        test('example', () => {
            expect(markAndCountAccessibleRolls(input)).toBe(13)
        })
    })

    describe('Part 2', () => {
        test('remove accessible', () => {
            let grid = 'x@x\n' + '.@x\n' + 'x@.'
            let expected = '.@.\n' + '.@.\n' + '.@.\n'
            expect(removeAccessibleFromGrid(grid.split('\n').map(x => x.split('').map(c => c as Cell)))
                .reduce((str, row) => str + row.reduce((str2, c) => str2 + c, '') + '\n', ''))
                .toBe(expected)
        })
        test('example', () => {
            expect(removeRolls(input)).toBe(43)
        })
    })
});
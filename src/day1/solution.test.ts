import {describe, expect, test} from "vitest";
import {solvePassword, solvePassword2, solvePassword2_alt, solvePassword_alt} from "./solution";

const input = "L68\n" +
    "                L30\n" +
    "                R48\n" +
    "                L5\n" +
    "                R60\n" +
    "                L55\n" +
    "                L1\n" +
    "                L99\n" +
    "                R14\n" +
    "                L82";

describe('Day 1: Password (part 1 & 2)', () => {
    describe('Decrypt password', () => {
        test('example 1', () => {
            expect(solvePassword(input, 50, 100, 0)).toBe(3);
            expect(solvePassword_alt(input, 50, 100, 0)).toBe(3);
        });

        test('example 2', () => {
            expect(solvePassword2(input, 50, 100, 0)).toBe(6);
            expect(solvePassword2_alt(input, 50, 100, 0)).toBe(6);
        });

    });
});
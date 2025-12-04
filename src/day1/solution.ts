import * as fs from "node:fs";

type Direction = "L" | "R";
type Instruction = [direction: Direction, movements: number];
export const instructionPattern = /([LR])(\d+)/g;

export const parseInput = (input: string) : Instruction[] => {
    return [...input.matchAll(instructionPattern)]
        .map(match => [match[1] as Direction, Number(match[2])]);
}

export const readInputFile = (filename: string): string => {
    return fs.readFileSync(filename, 'utf-8');
}

export const solvePassword = (input: string, start: number, mod: number, check: number) => {
    let instructions = parseInput(input);

    let counter = 0
    let dialPos = start;
    instructions.forEach((instruction) => {
        let [direction, movements] = instruction;
        switch (direction) {
            case "L": dialPos = (dialPos - movements) % mod; break;
            case "R": dialPos = (dialPos + movements) % mod; break;
        }
        if (dialPos < 0) dialPos +=mod;
        if (dialPos === check) counter++;
    })

    return counter
};

export const solvePassword_alt = (input: string, start: number, mod: number, check: number) => {
    let instructions = parseInput(input);

    let dialPos = start;
    let counter = 0;
    instructions.forEach((instruction) => {
        let [direction, movements] = instruction;
        let ticks = (direction === 'L' ? -1 : 1) * movements;
        dialPos = (dialPos + ticks + mod) % mod;
        counter += (dialPos === check) ? 1 : 0;
    })

    return counter
};

export const solvePassword2 = (input: string, start: number, mod: number, check: number) => {
    let instructions = parseInput(input);

    let counter = 0
    let dialPos = start;

    instructions.forEach((instruction) => {
        let [direction, movements] = instruction;
        switch (direction) {
            case "L": {
                for (let i = 0; i < movements; i++) {
                    dialPos = (dialPos - 1) % mod;
                    if (dialPos < 0) dialPos +=mod;
                    if (dialPos === check) counter++;
                }
                break;
            }
            case "R": {
                for (let i = 0; i < movements; i++) {
                    dialPos = (dialPos + 1) % mod;
                    if (dialPos < 0) dialPos +=mod;
                    if (dialPos === check) counter++;
                }
                break;
            }
        }
    })
    return counter;
};

export const solvePassword2_alt = (input: string, start: number, mod: number, check: number) => {
    // calculated since the boundary (check) === 0
    let instructions = parseInput(input);

    let dialPos = start;
    let counter = 0;
    instructions.forEach((instruction) => {
        let [direction, movements] = instruction;
        let ticks = (direction === 'L' ? -1 : 1) * movements;
        counter += ticks > 0
            ? Math.floor((dialPos + ticks) / mod) - Math.floor(dialPos / mod)
            : Math.floor((dialPos - 1) / mod) - Math.floor((dialPos - 1 + ticks) / mod);
        dialPos = (dialPos + ticks + mod) % mod;
    })

    return counter
};
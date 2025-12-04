import * as fs from "node:fs";

export const readInputFile = (filename: string): string => {
    return fs.readFileSync(filename, 'utf-8');
}

export const isInvalidId = (id: number): boolean => {
    let idAsString = id.toString();
    return idAsString.length % 2 === 0 &&
        idAsString.substring(0, idAsString.length / 2) === idAsString.substring(idAsString.length / 2);
}

export const splitStringByN = (str: string, n: number): string[] => {
    return Array.from({length: Math.ceil(str.length / n)}, (_, i) =>
        str.slice(i * n, i * n + n)
    );
}

export const isInvalidId_ext = (id: number): boolean => {
    let idAsString = id.toString();
    for (let i = 1; i <= Math.floor(idAsString.length / 2); i++) {
        let splitted = splitStringByN(idAsString, i);
        let splitted2 = splitted.filter(x => x === splitted[0]);
        if (splitted.length === splitted2.length) return true;
    }
    return false;
}

export const generateNumbersInRange = (from: number, to: number) : number[] => {
    return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

export const getListOfInvalidIds = (input: string, invalidIdFn: Function) : number[] => {
    return input.split(/[,]/)
        .map(it => it.trim())
        .filter(it => it.match(/(\d+)-(\d+)/))
        .map(it => it.match(/(\d+)-(\d+)/))
        .filter(it => it !== null)
        .flatMap(it => generateNumbersInRange(Number.parseInt(it[1]), Number.parseInt(it[2])))
        .filter(it => invalidIdFn(it));
}

export const sumOfInvalidIds = (input: string, ) : number => {
    return getListOfInvalidIds(input, isInvalidId).reduce((acc, curr) => acc + curr, 0)
}

export const sumOfInvalidIds_ext = (input: string, ) : number => {
    return getListOfInvalidIds(input, isInvalidId_ext).reduce((acc, curr) => acc + curr, 0)
}

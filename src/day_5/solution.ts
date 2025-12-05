export type Range = [number, number]
export type Pantry = {
    freshIngredientsIds: Range[],
    ingredientsIds: number[]
}

export const numberInRange = (n: number, range: Range) => {
    return range[0] <= n && n <= range[1]
}

export const countFreshIngredients = (pantry: Pantry): number => {
    return pantry.ingredientsIds.filter((id => pantry.freshIngredientsIds.some(range => numberInRange(id, range))))
        .reduce((counter, _) => counter + 1, 0)
}

export const loadInput = (input: string): Pantry => {
    let inputParsed = input.split('\n\n')

    let ranges = inputParsed[0].split('\n').map(line => {
        return line.split('-')
    }).map(lineRange => [Number.parseInt(lineRange[0]), Number.parseInt(lineRange[1])] as Range)

    let ingredients = inputParsed[1].split('\n').map(line => Number.parseInt(line))

    return {
        freshIngredientsIds: ranges,
        ingredientsIds: ingredients,
    }
}

export const mergingRanges = (ranges: Range[]): Range[] => {
    let rangesSorted = ranges.sort(([a, _], [b, __]) => a - b)

    let mergedRanges = []
    let current = rangesSorted[0]
    for (let i = 1; i < rangesSorted.length; i++) {
        if (current[1] < rangesSorted[i][0]) {
            // no overlap
            mergedRanges.push(current)
            current = rangesSorted[i]
        } else if (current[1] < rangesSorted[i][1]) {
            // inside overlap - prolong
            current[1] = rangesSorted[i][1]
        }
    }
    mergedRanges.push(current)

    return mergedRanges
}

export const countNumbersInRanges = (ranges: Range[]): number => {
    return ranges.map((range) => range[1]-range[0]+1)
        .reduce((counter, num) => counter + num, 0)
}
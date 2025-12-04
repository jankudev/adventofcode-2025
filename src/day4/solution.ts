export type Cell = '.' | '@' | 'x'
export type Grid = Cell[][]

export const printGrid = (grid: Grid) => {
    console.log(grid.map(row => row.reduce((rowStr, cell) => rowStr + cell, ''))
        .reduce((gridStr, row) => gridStr + row + '\n', ''))
}

function markAccessibleRolls(grid: Cell[][]) {
    let modifiers = [[-1, -1], [-1, 0], [-1, 1],
                                [ 0, -1],          [ 0, 1],
                                [ 1, -1], [ 1, 0], [ 1, 1]]

    let height = grid.length
    let width = grid[0].length

    return grid.map((row, i) => {
        return row.map((cell, j) => {
            if (cell == '.') return '.' as Cell

            let count = modifiers.map((modifier) => [modifier[0] + i, modifier[1] + j])
                .filter((coords) => 0 <= coords[0] && coords[0] < height && 0 <= coords[1] && coords[1] < width)
                .map((coords) => grid[coords[0]][coords[1]])
                .reduce((count, cell) => count + (cell == '@' ? 1 : 0), 0)

            if (count < 4) return 'x' as Cell
            return '@' as Cell
        })
    })
}

function countAccessibleRolls(grid: Cell[][]) {
    return grid.flatMap(row => row)
        .reduce((count, cell) => count + (cell == 'x' ? 1 : 0), 0)
}

function inputToGrid(inputGrid: string) {
    let grid: Grid = inputGrid.split('\n').map(row => {
        return row.split('').map((char) => char as Cell)
    })
    return grid;
}

export const markAndCountAccessibleRolls = (inputGrid: string): number => {
    let grid = inputToGrid(inputGrid)
    let markedGrid = markAccessibleRolls(grid)
    printGrid(markedGrid)
    return countAccessibleRolls(markedGrid)
}

export const removeAccessibleFromGrid = (grid: Grid): Grid => {
    return grid.map(row => row.map(cell => (cell == 'x') ? '.' : cell))
}

export const removeRolls = (inputGrid: string): number => {
    let grid = inputToGrid(inputGrid)

    let removed = 0
    let count = 0

    do {
        grid = markAccessibleRolls(grid)
        //printGrid(grid)
        count = countAccessibleRolls(grid)
        removed += count
        grid = removeAccessibleFromGrid(grid)
    } while (count != 0)

    printGrid(grid)
    return removed
}
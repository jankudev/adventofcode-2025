export const twoBatteriesJoltage = (batteryA: number, batteryB: number): number => {
    return Number.parseInt(`${batteryA}${batteryB}`)
}

export const nBatteriesJoltage = (...batteries: number[]): number => {
    return Number.parseInt(batteries.reduce((res, it) => `${res}${it}`, ''))
}

export const batteryPackJoltage = (batteryPack: string): number => {
    let batteries = batteryPack.split('').map(Number);
    let batA = Math.max(...batteries.slice(0, batteries.length - 1))
    let batB = Math.max(...batteries.slice(batteries.indexOf(batA)+1, batteries.length))
    return twoBatteriesJoltage(batA, batB)
}

export const nBatteryPackJoltage = (batteryPack: string, num: number): number => {
    let batteries = batteryPack.split('').map(Number)
    let selected: number[] = []

    let counter = num
    let start = 0
    let end = batteries.length - counter + 1

    while (counter > 0) {
        let idx_max = start
        for (let i = start; i < end; i++) {
            if (batteries[idx_max] < batteries[i]) {
                idx_max = i
            }
        }
        selected.push(idx_max)
        start = idx_max + 1
        counter--
        end++
    }

    return Number.parseInt(selected.map(idx => batteries[idx]).reduce((total, battery) => `${total}${battery}`, ''))
}


export const totalJoltage = (batteryPacks: string[]): number => {
    return batteryPacks.map(batteryPackJoltage)
        .reduce((total, joltage) => total + joltage, 0)
}

export const totalJoltageExtended = (batteryPacks: string[], num: number): number => {
    return batteryPacks.map(it => nBatteryPackJoltage(it, num))
        .reduce((total, joltage) => total + joltage, 0)
}
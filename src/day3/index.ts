import fs from "node:fs";
import { totalJoltageExtended} from "./solution";

const input = fs.readFileSync('input.txt', 'utf-8').split('\n')
console.log(totalJoltageExtended(input, 12))
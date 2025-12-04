import fs from "node:fs";
import { removeRolls} from "./solution";

const input = fs.readFileSync('input.txt', 'utf-8')
//console.log(markAndCountAccessibleRolls(input))
console.log(removeRolls(input))
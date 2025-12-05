import fs from "node:fs";
import {countFreshIngredients, countNumbersInRanges, loadInput, mergingRanges, Pantry} from "./solution";

const input = fs.readFileSync('input.txt', 'utf-8')

const pantry: Pantry = loadInput(input)
console.log(countFreshIngredients(pantry))
console.log(countNumbersInRanges(mergingRanges(pantry.freshIngredientsIds)))
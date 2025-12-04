import fs from "node:fs";
import {sumOfInvalidIds_ext} from "./solution";

const input= fs.readFileSync('input.txt', 'utf-8');
console.log(sumOfInvalidIds_ext(input))
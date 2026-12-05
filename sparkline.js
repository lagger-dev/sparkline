#!/usr/bin/env node
"use strict";

/**
 * sparkline: мини-график из чисел блоками ▁▂▃▄▅▆▇█.
 *
 * Примеры:
 *   node sparkline.js 3 5 2 8 7 9
 *   echo "10 12 9 15" | node sparkline.js
 */

const BLOCKS = "▁▂▃▄▅▆▇█";

/** Превращает массив чисел в строку-график. Пустой массив даёт пустую строку. */
function sparkline(values) {
  if (values.length === 0) return "";
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (min === max) return BLOCKS[3].repeat(values.length);
  return values
    .map((v) => {
      const idx = Math.round(((v - min) / (max - min)) * (BLOCKS.length - 1));
      return BLOCKS[idx];
    })
    .join("");
}

/**
 * Разбирает числа. Разделители: пробелы и точка с запятой.
 * Запятая внутри числа это десятичный знак (1,5 = 1.5). Бросает ошибку на мусор.
 */
function parseNumbers(tokens) {
  return tokens
    .join(" ")
    .split(/[\s;]+/)
    .filter(Boolean)
    .map((t) => {
      const n = Number(t.replace(",", "."));
      if (!Number.isFinite(n)) throw new Error(`не число: «${t}»`);
      return n;
    });
}

function main() {
  const args = process.argv.slice(2);
  const fromArgs = args.length > 0;
  const finish = (tokens) => {
    try {
      const values = parseNumbers(tokens);
      if (values.length === 0) {
        console.error("Дай числа: node sparkline.js 3 5 2 8");
        process.exit(1);
      }
      console.log(sparkline(values));
    } catch (e) {
      console.error(e.message);
      process.exit(1);
    }
  };
  if (fromArgs) {
    finish(args);
  } else {
    let input = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (c) => (input += c));
    process.stdin.on("end", () => finish([input]));
  }
}

if (require.main === module) main();

module.exports = { sparkline, parseNumbers };

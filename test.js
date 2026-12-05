const assert = require("assert");
const { sparkline, parseNumbers } = require("./sparkline.js");

assert.strictEqual(sparkline([]), "");
assert.strictEqual(sparkline([1, 2, 3, 4, 5, 6, 7, 8]), "▁▂▃▄▅▆▇█");
assert.strictEqual(sparkline([8, 1]), "█▁");
assert.strictEqual(sparkline([5, 5, 5]), "▄▄▄");
assert.deepStrictEqual(parseNumbers(["1,5 2;3"]), [1.5, 2, 3]);
assert.throws(() => parseNumbers(["abc"]), /не число/);
console.log("все проверки пройдены");

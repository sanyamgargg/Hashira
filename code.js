const fs = require("fs");


function lagrangeInterpolation(xs, ys) {
  let n = xs.length;
  let result = 0;

  for (let i = 0; i < n; i++) {
    let term = ys[i];
    for (let j = 0; j < n; j++) {
      if (i !== j) {
        term *= (0 - xs[j]) / (xs[i] - xs[j]);
      }
    }
    result += term;
  }

  return result;
}

// --- Main ---
function main() {
  const filename = "value.json";

  let rawData;
  try {
    rawData = fs.readFileSync(filename, "utf-8");
  } catch (err) {
    console.error("Error reading file:", err.message);
    process.exit(1);
  }

  let j = JSON.parse(rawData);

  let xs = [];
  let ys = [];

  for (let key in j) {
    if (key === "keys") continue;

    let xi = parseInt(key);
    let base = parseInt(j[key].base);
    let valStr = j[key].value;
    let yi = parseInt(valStr, base);

    xs.push(xi);
    ys.push(yi);
  }

  let C = lagrangeInterpolation(xs, ys);
  console.log(C);
}

main();
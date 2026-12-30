// Swap adjacent code points on each line; spread iterates code points,
// so characters past U+FFFF stay whole, and an odd last one keeps its place.
const fs = require("fs");
const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
lines.pop();
const out = lines.map((line) => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const t = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = t;
  }
  return chars.join("");
});
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out.join("\n") + "\n");

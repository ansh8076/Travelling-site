const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ejs = require("ejs");

const ignored = new Set(["node_modules", ".git"]);
const jsFiles = [];
const ejsFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (entry.isFile() && fullPath.endsWith(".js")) {
      jsFiles.push(fullPath);
    } else if (entry.isFile() && fullPath.endsWith(".ejs")) {
      ejsFiles.push(fullPath);
    }
  }
}

walk(process.cwd());

for (const file of jsFiles) {
  new vm.Script(fs.readFileSync(file, "utf8"), { filename: file });
}
for (const file of ejsFiles) {
  ejs.compile(fs.readFileSync(file, "utf8"), { filename: file });
}

console.log(`Validated ${jsFiles.length} JavaScript files and ${ejsFiles.length} EJS templates.`);

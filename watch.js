const chokidar = require("chokidar");
const { spawn } = require("child_process");

let timer = null;
let building = false;
let pending = false;

function build() {
  if (building) { pending = true; return; }
  building = true;
  const start = Date.now();
  console.log("[watch] rebuilding...");
  const p = spawn("node", ["node_modules/.bin/honkit", "build"], { stdio: "inherit" });
  p.on("exit", (code) => {
    if (code === 0) {
      const inj = spawn("node", ["inject-darkmode.js"], { stdio: "inherit" });
      inj.on("exit", () => {
        building = false;
        console.log(`[watch] build+inject (${Date.now()-start}ms)`);
        if (pending) { pending = false; schedule(); }
      });
    } else {
      building = false;
      console.log(`[watch] build failed=${code}`);
      if (pending) { pending = false; schedule(); }
    }
  });
  p.on("error", (e) => { building = false; console.error("[watch] spawn error:", e.message); });
}

function schedule() {
  clearTimeout(timer);
  timer = setTimeout(build, 800);
}

const watcher = chokidar.watch([
  "*.md", "**/*.md",
  "book.json", "SUMMARY.md",
  "assets/**", "smp/assets/**", "pvp/assets/**",
  "styles/**"
], {
  ignored: ["_book/**", "node_modules/**", ".npm/**"],
  ignoreInitial: true,
  awaitWriteFinish: { stabilityThreshold: 400, pollInterval: 100 }
});

watcher.on("all", (event, file) => {
  console.log(`[watch] ${event} ${file}`);
  schedule();
});
watcher.on("ready", () => console.log("[watch] ready, watching for changes"));
watcher.on("error", (e) => console.error("[watch] error:", e.message));

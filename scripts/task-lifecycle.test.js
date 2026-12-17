const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");

const criteria = "Sprawdź zapis, odczyt i cenę 2,50 zł.";
function fixture(t, mode = "CONTENT_FIX") {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "workflow-review-"));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const file = path.join(cwd, "tasks/todo.md");
  const archive = path.join(cwd, "tasks/archive");
  function run(script, ...args) {
    return spawnSync(process.execPath, [path.join(__dirname, script), ...args],
      { cwd, encoding: "utf8", env: { ...process.env, CHECK_TASK_FILE: file } });
  }
  const created = run("task-lifecycle.js", "new", "--slug", "cena", "--mode", mode,
    "--files", "one.js,two.js", "--success", criteria);
  assert.equal(created.status, 0, created.stderr);
  const read = () => fs.readFileSync(file, "utf8");
  const save = text => fs.writeFileSync(file, text);
  const check = () => run("check-task.js");
  const close = (...args) => run("task-lifecycle.js", "close", ...args);
  const archived = () => fs.readFileSync(path.join(archive, fs.readdirSync(archive)[0]), "utf8");
  function blocked() {
    const before = read();
    const result = close("--result", "PASS");
    assert.equal(result.status, 1, result.stdout);
    assert.match(result.stderr, /Review/);
    assert.equal(read(), before);
    assert.equal(fs.existsSync(archive), false);
  }
  return { read, save, check, close, archived, blocked };
}

function completed(text) {
  return text.replace("nie zakończono.", "Poprawiono zapis ceny.")
    .replace("nie uruchomiono jeszcze.", "node --test price.test.js, obie próby przeszły.")
    .replace("brak finalnej weryfikacji.", "brak.");
}

test("preserves commas in criteria while splitting allowed paths, archives and resets", t => {
  const f = fixture(t, "RUNTIME_FIX");
  assert.ok(f.read().includes(criteria));
  assert.match(f.read(), /- one.js\n- two.js/);
  f.save(completed(f.read()).replace("## Plan", "## Plan\nPASS / FAIL: FAIL"));
  assert.equal(f.close("--result", "PASS").status, 0);
  assert.ok(f.archived().includes(criteria));
  assert.match(f.archived(), /## Plan\nPASS \/ FAIL: FAIL/);
  assert.match(f.archived(), /## Review \/ Wyniki[\s\S]*PASS \/ FAIL: PASS/);
  assert.match(f.read(), /Task Status: READY_FOR_NEXT_TASK/);
  assert.equal(f.check().status, 0);
  assert.equal(f.close("--result", "PASS").status, 1);
});

test("pending is valid during work, but PASS cannot archive a template", t => {
  const f = fixture(t);
  assert.equal(f.check().status, 0);
  f.blocked();
  assert.equal(f.close("--result", "FAIL").status, 0);
  assert.match(f.archived(), /Result: FAIL/);
});

test("both entry points reject missing, placeholder and ambiguous PASS evidence", t => {
  const f = fixture(t);
  const template = f.read().replace("Nie uruchomiono testów", "PASS");
  const valid = completed(template);
  for (const bad of [template, valid.replace(/^Jak sprawdzono:.*$/m, "Jak sprawdzono:  "),
    valid.replace(/^Jak sprawdzono:.*$/m, "Jak sprawdzono: PASS"),
    valid.replace(/^Co zmieniono:.*$/m, ""), valid + "\nPASS / FAIL: FAIL\n",
    valid.replace("## Review / Wyniki", "## Brak")]) {
    f.save(bad);
    assert.equal(f.check().status, 1);
    f.blocked();
  }
  f.save(valid.replaceAll("\n", "\r\n"));
  assert.equal(f.check().status, 0);
  assert.equal(f.close().status, 0);
});

test("a failed review cannot be overridden by --result PASS", t => {
  const f = fixture(t);
  f.save(completed(f.read()).replace("Nie uruchomiono testów", "FAIL"));
  f.blocked();
  assert.equal(f.close().status, 0);
  assert.match(f.archived(), /Result: FAIL/);
});

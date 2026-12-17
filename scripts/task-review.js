const heading = /^## Review \/ Wyniki[ \t]*\r?$/gm;
const verdict = /^PASS \/ FAIL:[ \t]*(PASS|FAIL|Nie uruchomiono testów)[ \t]*$/i;
const placeholder = /^(?:nie (?:zakończono|sprawdzono|testowano|wykonano|uruchomiono(?: jeszcze| testów)?)|brak(?: dowodu| weryfikacji| finalnej weryfikacji)?|do uzupełnienia|todo|n\/a|pass|fail|ok)[.! ]*$/i;

function reviewTask(text, requested) {
  const sections = text.split(heading);
  if (sections.length !== 2) throw new Error("Expected one Review / Wyniki section.");
  const body = sections[1].split(/^## /m, 1)[0];
  const lines = body.split(/\r?\n/);
  const statuses = [...body.matchAll(/^PASS \/ FAIL:.*$/gim)];
  if (statuses.length !== 1) throw new Error("Review / Wyniki requires one PASS / FAIL field.");
  const [status] = statuses;
  const recorded = status[0].match(verdict)?.[1].toUpperCase();
  if (!recorded) throw new Error("Review / Wyniki requires one valid PASS / FAIL field.");

  const result = requested || recorded;
  // Legacy idle templates report PASS even though there is no active task.
  const header = text.split(/^## /m, 1)[0];
  const idle = /^Task Status: READY_FOR_NEXT_TASK$/m.test(header) &&
    /^Task ID: .+-ready-for-next-task$/m.test(header);
  if (result === "PASS" && !idle) {
    if (recorded === "FAIL") throw new Error("Review / Wyniki records FAIL. Recheck before changing it.");
    for (const label of ["Co zmieniono:", "Jak sprawdzono:"]) {
      const fields = lines.filter(line => line.startsWith(label));
      const value = fields.length === 1 ? fields[0].slice(label.length).trim() : "";
      if (!/\p{L}/u.test(value) || placeholder.test(value)) {
        throw new Error(`Review / Wyniki requires concrete evidence in "${label}"`);
      }
    }
  }

  const offset = text.length - sections[1].length + status.index;
  return { result, text: text.slice(0, offset) + "PASS / FAIL: " + result +
    text.slice(offset + status[0].length) };
}

module.exports = { reviewTask };

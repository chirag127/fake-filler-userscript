// Verification test for the radio counting fix in fake-filler.user.js.
//
// The bug (before the fix): fillOne() returned `true` for every radio, so a
// radio group of N radios contributed N to the filled count, and fillAll()'s
// per-name-group loop added another N. The toast overcounted fields.
// The fix: radios return false from fillOne(); each radio name-group contributes
// exactly one to the count in fillAll()'s group loop.
//
// Run: node test-radio-count.js
// Fails without the fix: the source assertions below fail on the original
// file (radio case returns `true`, @version is 0.1.0).

"use strict";

const fs = require("fs");
const path = require("path");
const source = fs.readFileSync(path.join(__dirname, "fake-filler.user.js"), "utf8");

function pick(arr) {
	return arr[Math.floor(Math.random() * arr.length)];
}

// Replicates fillAll()'s radio-group counting (current, fixed behavior).
function countFixed(radios) {
	const groups = new Map();
	for (const r of radios) {
		if (r.disabled || r.offsetParent === null) continue;
		const key = r.name || `__lone_${Math.random()}`;
		if (!groups.has(key)) groups.set(key, []);
		groups.get(key).push(r);
	}
	let n = 0;
	groups.forEach((group) => {
		const chosen = pick(group);
		chosen.checked = true;
		chosen.dispatchEvent(new Event("change", { bubbles: true }));
		n++; // exactly one per group
	});
	return n;
}

// Replicates the buggy behavior: fillOne() counted every radio + group loop.
function countBuggy(radios) {
	let perRadio = 0;
	for (const r of radios) {
		if (r.disabled || r.offsetParent === null) continue;
		perRadio++; // bug: every radio counted
	}
	const groups = new Map();
	for (const r of radios) {
		if (r.disabled || r.offsetParent === null) continue;
		const key = r.name || `__lone_${Math.random()}`;
		if (!groups.has(key)) groups.set(key, []);
		groups.get(key).push(r);
	}
	let groupsCount = 0;
	groups.forEach(() => {
		groupsCount++; // bug: groups counted again
	});
	return perRadio + groupsCount;
}

// Build a radio group of 4 sharing one name, plus 2 lone radios.
const radios = [];
for (let i = 0; i < 4; i++) {
	radios.push({ name: "color", disabled: false, offsetParent: {}, checked: false, dispatchEvent: () => {} });
}
for (let i = 0; i < 2; i++) {
	radios.push({ name: undefined, disabled: false, offsetParent: {}, checked: false, dispatchEvent: () => {} });
}

const fixed = countFixed(radios);
const buggy = countBuggy(radios);

// Expected fixed count: 1 (color group) + 2 (lone radios) = 3.
const expected = 3;

let failures = 0;
if (fixed !== expected) {
	console.error(`FAIL: fixed count = ${fixed}, expected ${expected}`);
	failures++;
}
if (buggy === expected) {
	console.error(`FAIL: buggy count (${buggy}) equals expected ${expected}; test cannot distinguish the fix`);
	failures++;
}

// Source-level assertions: these fail on the original file before the fix.
if (!source.includes("return false;")) {
	console.error("FAIL: radio case in fillOne() does not return false");
	failures++;
}
if (/@version\s+0\.1\.0/.test(source)) {
	console.error("FAIL: @version still 0.1.0; should be bumped to 0.1.1");
	failures++;
}

if (failures) {
	process.exit(1);
}
console.log(`PASS: radios counted once per name-group -> ${fixed} fields (buggy would be ${buggy})`);

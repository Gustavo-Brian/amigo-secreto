const { test } = require("node:test");
const assert = require("node:assert/strict");
const { adicionar, sortear } = require("../app.js");

test("normalize spaces and preserve accents and punctuation", () => {
    const names = [];
    assert.equal(adicionar(names, "  Érica   D'Ávila  "), "");
    assert.deepEqual(names, ["Érica D'Ávila"]);
});

test("reject repeated names across casing and Unicode composition", () => {
    const names = ["João Silva"];
    assert.ok(adicionar(names, " joa\u0303o  SILVA "));
    assert.deepEqual(names, ["João Silva"]);
});

test("reject empty, invisible, markup and oversized input without mutation", () => {
    const names = [];
    for (const value of ["", " \t ", "123", "A\u202eB", "<b>Ana</b>", "a".repeat(61)]) {
        assert.ok(adicionar(names, value));
    }
    assert.deepEqual(names, []);
    assert.equal(adicionar(names, "a".repeat(60)), "");
});

test("draw first, last and only participant without replacement", () => {
    const names = ["Ana", "Bia", "Caio"];
    assert.equal(sortear(names, () => 0), "Ana");
    assert.equal(sortear(names, () => 0.9999), "Caio");
    assert.equal(sortear(names, () => 0.5), "Bia");
    assert.deepEqual(names, []);
});

test("an empty list consumes no randomness and allows a new round", () => {
    const names = [];
    assert.equal(sortear(names, () => assert.fail()), null);
    assert.equal(adicionar(names, "Léo"), "");
    assert.equal(sortear(names, () => 0), "Léo");
});

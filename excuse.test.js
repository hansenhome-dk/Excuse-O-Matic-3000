const test = require("node:test");
const assert = require("node:assert");
const { getExcuse } = 
    require("./excuse.js");

test("returns the first excuse", () => {
    const result = getExcuse(0);
    assert.strictEqual(result, "My Cat ate my Internet.");
});

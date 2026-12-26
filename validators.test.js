const test = require("node:test");
const assert = require("node:assert");
const { validateDevice,validateDeviceOnline } = require("./validators");

test("valid device passes", () => {
  const result = validateDevice({name: "pixel",os: "ios"})
  assert.strictEqual(result,null)
});

test("undefined body is rejected",()=>{
  const result = validateDevice(undefined)
  assert.notStrictEqual(result,null)
})
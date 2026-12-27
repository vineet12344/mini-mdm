const test = require("node:test");
const assert = require("node:assert");
const { validateDevice, validateDeviceOnline } = require("./validators");

// ---------- validateDevice ----------

const OBJECT_MSG = "request body must be a JSON object";

const validDevices = [
  ["an ios device", { name: "iPhone 12", os: "ios" }],
  ["an android device", { name: "Pixel 8", os: "android" }],
];

for (const [label, body] of validDevices) {
  test(`validateDevice accepts ${label}`, () => {
    assert.strictEqual(validateDevice(body), null);
  });
}

// [label, input, exact message the validator must return]
const invalidDevices = [
  ["undefined", undefined, OBJECT_MSG],
  ["null", null, OBJECT_MSG],
  ["an array", [], OBJECT_MSG],
  ["missing os", { name: "Pixel" }, "Invalid Keys"],
  ["missing name", { os: "ios" }, "Invalid Keys"],
  ["numeric name", { name: 5, os: "ios" }, "Invalid Device name,must be a string"],
  ["blank name", { name: "   ", os: "ios" }, "name must not be empty"],
  ["empty name", { name: "", os: "android" }, "name must not be empty"],
  ["unknown os", { name: "x", os: "windows" }, "os must be either android or ios"],
];

for (const [label, body, expected] of invalidDevices) {
  test(`validateDevice rejects ${label}`, () => {
    assert.strictEqual(validateDevice(body), expected);
  });
}

// ---------- validateDeviceOnline ----------

const validOnlineBodies = [
  ["online is true", { online: true }],
  ["online is false", { online: false }],
];

for (const [label, body] of validOnlineBodies) {
  test(`validateDeviceOnline accepts ${label}`, () => {
    assert.strictEqual(validateDeviceOnline(body), null);
  });
}

const BODY_MSG = "Body must be type object";
const BOOLEAN_MSG = "online must be a boolean value";

const invalidOnlineBodies = [
  ["undefined", undefined, BODY_MSG],
  ["null", null, BODY_MSG],
  ["an array", [], BODY_MSG],
  ["an empty object", {}, BOOLEAN_MSG],
  ["online as a string", { online: "yes" }, BOOLEAN_MSG],
  ["online as a number", { online: 1 }, BOOLEAN_MSG],
];

for (const [label, body, expectedMessage] of invalidOnlineBodies) {
  test(`validateDeviceOnline rejects ${label}`, () => {
    assert.deepStrictEqual(validateDeviceOnline(body), {
      statusCode: 400,
      error: expectedMessage,
    });
  });
}
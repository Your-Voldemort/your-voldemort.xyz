import assert from "node:assert/strict";
import { test } from "node:test";
import { readVisitorLocation } from "./location.ts";

test("reads valid visitor location metadata", () => {
  assert.deepEqual(
    readVisitorLocation(new Headers({
      "x-vercel-ip-city": " New York ",
      "x-vercel-ip-country-region": "NY",
      "x-vercel-ip-country": "US",
      "x-vercel-ip-latitude": "40.7",
      "x-vercel-ip-longitude": "-74",
    })),
    { city: "New York", region: "NY", country: "US", latitude: 40.7, longitude: -74 },
  );
});

test("rejects invalid coordinates and handles missing metadata", () => {
  assert.deepEqual(
    readVisitorLocation(new Headers({
      "x-vercel-ip-latitude": "91",
      "x-vercel-ip-longitude": "not-a-number",
    })),
    { city: null, region: null, country: null, latitude: null, longitude: null },
  );
  assert.equal(readVisitorLocation(new Headers({ "x-vercel-ip-city": "a".repeat(200) })).city?.length, 160);
});

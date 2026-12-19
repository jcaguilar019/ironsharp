import { test } from "node:test";
import assert from "node:assert/strict";
import { effectiveTier, isPro } from "./membership.js";
import { hasPro } from "./tiers.js";

const past = new Date(Date.now() - 86_400_000);
const future = new Date(Date.now() + 86_400_000);

test("effectiveTier: expiry passively downgrades to free", () => {
  assert.equal(effectiveTier({ membershipTier: "family", membershipExpiresAt: null }), "family");
  assert.equal(effectiveTier({ membershipTier: "family", membershipExpiresAt: future }), "family");
  assert.equal(effectiveTier({ membershipTier: "family", membershipExpiresAt: past }), "free");
});

test("hasPro: every stored paid tier counts as Pro, free does not", () => {
  for (const t of ["connect", "sharpen", "family"]) assert.equal(hasPro(t), true);
  assert.equal(hasPro("free"), false);
  assert.equal(hasPro(null), false);
  assert.equal(hasPro(undefined), false);
});

test("isPro: an expired paid membership is not Pro", () => {
  assert.equal(isPro({ membershipTier: "family", membershipExpiresAt: null }), true);
  assert.equal(isPro({ membershipTier: "family", membershipExpiresAt: past }), false);
  assert.equal(isPro({ membershipTier: "free", membershipExpiresAt: null }), false);
});

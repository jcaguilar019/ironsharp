import { test } from "node:test";
import assert from "node:assert/strict";
import {
  pacingFor,
  isCalendarPaced,
  joinBlockedReason,
  isIntimate,
  sendsPartnerPing,
} from "./group-types.js";

test("pacingFor: up to ten waits for everyone, past ten runs on the clock", () => {
  assert.equal(pacingFor(1), "convoy");
  assert.equal(pacingFor(2), "convoy");
  assert.equal(pacingFor(10), "convoy");
  assert.equal(pacingFor(11), "calendar");
  assert.equal(pacingFor(300), "calendar");
});

test("isCalendarPaced mirrors pacingFor", () => {
  assert.equal(isCalendarPaced(11), true);
  assert.equal(isCalendarPaced(4), false);
});

test("joinBlockedReason: a group takes anyone, a one-on-one stops at two", () => {
  assert.equal(joinBlockedReason("small-group", 3), null);
  assert.equal(joinBlockedReason("small-group", 500), null);
  // Retired ladder values read as an ordinary group.
  assert.equal(joinBlockedReason("large-group", 40), null);
  assert.equal(joinBlockedReason("one-on-one", 2), null);
  assert.match(joinBlockedReason("one-on-one", 3) ?? "", /two of you/);
});

test("isIntimate: the by-name line sits at ten", () => {
  assert.equal(isIntimate(10), true);
  assert.equal(isIntimate(11), false);
});

test("the partner ping stops at five, below the by-name line", () => {
  // Deliberately lower than INTIMATE_MAX: a roster of ten costs one screen,
  // but pinging ten people every time one finishes costs ninety pushes a day.
  assert.equal(sendsPartnerPing(5), true);
  assert.equal(sendsPartnerPing(6), false);
  // The gap is the point — six people are named on screen and silent in pocket.
  assert.equal(isIntimate(6), true);
  assert.equal(sendsPartnerPing(6), false);
});

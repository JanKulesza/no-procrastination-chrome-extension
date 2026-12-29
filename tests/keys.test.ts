import {test,expect} from "vitest";
import { genKey, hashKey } from "../src/keys";

test("key has 32 hex characters", () => {
  expect(genKey()).match(/^[0-9a-f]{32}$/);
});

test("every key is different", () => {
  expect(genKey()).not.toBe(genKey());
});

test("hash matches known SHA-256 value", async () => {
  expect(await hashKey("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
});

test("hash ignores spaces and letter case", async () => {
  expect(await hashKey("  ABC ")).toBe(await hashKey("abc"));
});
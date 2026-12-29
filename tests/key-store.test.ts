import { beforeEach, expect, test, vi } from "vitest";
import { createFirstKey, redeemKey } from "../src/key-store";

let data: Record<string, unknown>;

beforeEach(() => {
  data = {};
  vi.stubGlobal("chrome", {
    storage: {
      local: {
        get: async () => data,
        set: async (items: Record<string, unknown>) => {
          data = { ...data, ...items };
        },
      },
    },
  });
});

test("first key can be created only once", async () => {
    const first = await createFirstKey();
    expect(first).not.toBeNull();

    const second = await createFirstKey().catch(() => null);
    expect(second).toBeNull();
});

test("redeemed key is replaced with new key", async () => {
    const first = await createFirstKey();
    expect(first).not.toBeNull();

    const second = await redeemKey(first);
    expect(second).not.toBeNull();
    expect(await redeemKey(second!)).not.toBeNull();
});

test("invalid key cannot be redeemed", async () => {
    expect(await redeemKey("invalid")).toBeNull();
});

test("invalid key changes nothing", async () => {
    const first = await createFirstKey();

    expect(await redeemKey("invalid")).toBeNull();
    expect(await redeemKey(first)).not.toBeNull();
});
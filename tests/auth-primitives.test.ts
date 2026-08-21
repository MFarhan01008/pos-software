import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword, hashSessionToken } from "@/lib/auth/password";

describe("authentication primitives", () => {
  it("hashes and verifies passwords without storing plaintext", async () => {
    const password = "correct horse battery staple";
    const encoded = await hashPassword(password);

    expect(encoded).not.toContain(password);
    expect(await verifyPassword(password, encoded)).toBe(true);
    expect(await verifyPassword("wrong password", encoded)).toBe(false);
  });

  it("produces deterministic hashes for session lookup", () => {
    expect(hashSessionToken("token")).toBe(hashSessionToken("token"));
    expect(hashSessionToken("token")).not.toBe(hashSessionToken("other-token"));
  });
});

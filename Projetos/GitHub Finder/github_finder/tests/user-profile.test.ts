import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const userStyles = readFileSync(
  new URL("../src/components/User.module.css", import.meta.url),
  "utf8",
);
const globalStyles = readFileSync(
  new URL("../src/index.css", import.meta.url),
  "utf8",
);

describe("user profile styles", () => {
  it("keeps the profile card full width and constrains only the avatar", () => {
    expect(userStyles).toMatch(/\.user\s*\{[^}]*width:\s*100%/s);
    expect(userStyles).toMatch(
      /\.avatar\s*\{[^}]*width:\s*140px[^}]*height:\s*140px[^}]*object-fit:\s*cover/s,
    );
  });

  it("applies the loaded Inter font as the global font family", () => {
    expect(globalStyles).toMatch(
      /\*\s*\{[^}]*font-family:\s*"Inter",\s*sans-serif/s,
    );
  });
});

import { it, expect } from "@jest/globals";

it("passes but errors", async () => {
  setTimeout(() => {
    throw new Error("an error");
  }, 10);
  expect(true).toBe(true);

  await new Promise((res) => {
    setTimeout(res, 20);
  });
});

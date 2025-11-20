import { commandments, pickRandomCommandment } from "./commandments";

describe("commandments", () => {
  it("contains at least one entry", () => {
    expect(commandments.length).toBeGreaterThan(0);
  });

  it("returns an index within range", () => {
    const index = pickRandomCommandment(commandments.length);
    expect(index).toBeGreaterThanOrEqual(0);
    expect(index).toBeLessThan(commandments.length);
  });
});

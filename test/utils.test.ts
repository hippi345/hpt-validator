import { addItemsWithLimit, removeBOM } from "../src/utils.js";

describe("utility functions", () => {
  describe("#addItemsWithLimit", () => {
    it("should not crash when adding half a million items with no limit", () => {
      const mainList = [1, 2, 3];
      const newItems = Array(500000).fill(4);
      addItemsWithLimit(newItems, mainList, 0);
      expect(mainList).toHaveLength(500003);
    });
  });

  describe("#removeBOM", () => {
    it("strips a UTF-8 BOM from a string chunk", () => {
      expect(removeBOM("\uFEFF{}")).toBe("{}");
    });

    it("strips a UTF-8 BOM from a Buffer chunk without calling string methods", () => {
      const withBom = Buffer.concat([
        Buffer.from([0xef, 0xbb, 0xbf]),
        Buffer.from('{"a":1}', "utf8"),
      ]);
      expect(removeBOM(withBom).equals(Buffer.from('{"a":1}', "utf8"))).toBe(
        true
      );
    });
  });
});

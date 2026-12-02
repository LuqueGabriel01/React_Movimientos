import { formatCurrency, formatDate } from "./movement-list.format";

const normalizeSpaces = (text: string): string =>
  text.replace(/ /g, " ");

describe("pages/movement-list/movement-list.format specs", () => {
  describe("formatCurrency", () => {
    it("should format a negative amount in euros", () => {
      const value = -400;

      const result = normalizeSpaces(formatCurrency(value));

      expect(result).toEqual("-400,00 €");
    });

    it("should format decimals with comma", () => {
      const value = 24.5;

      const result = normalizeSpaces(formatCurrency(value));

      expect(result).toEqual("24,50 €");
    });
  });

  describe("formatDate", () => {
    it("should format a date as dd/mm/yyyy", () => {
      const date = new Date("2019-12-09T21:30:00");

      const result = formatDate(date);

      expect(result).toEqual("09/12/2019");
    });
  });
});

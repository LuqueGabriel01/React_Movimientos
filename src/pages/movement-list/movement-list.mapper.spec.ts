import * as apiModel from "./api";
import {
  mapAccountFromApiToVm,
  mapMovementListFromApiToVm,
} from "./movement-list.mapper";

describe("pages/movement-list/movement-list.mapper specs", () => {
  describe("mapAccountFromApiToVm", () => {
    it("should map the account name to alias and keep iban, id and balance", () => {
      const account: apiModel.Account = {
        id: "1",
        iban: "ES91 2100 0418 4502 0005 1332",
        type: "1",
        name: "Gastos mes",
        balance: 1490,
        lastTransaction: "2019-12-09T21:30:00",
      };

      const result = mapAccountFromApiToVm(account);

      expect(result).toEqual({
        id: "1",
        alias: "Gastos mes",
        iban: "ES91 2100 0418 4502 0005 1332",
        balance: 1490,
      });
    });
  });

  describe("mapMovementListFromApiToVm", () => {
    it("should return empty array when it feeds empty array", () => {
      const movementList: apiModel.Movement[] = [];

      const result = mapMovementListFromApiToVm(movementList);

      expect(result).toEqual([]);
    });

    it("should map dates to Date objects and drop accountId", () => {
      const movementList: apiModel.Movement[] = [
        {
          id: "1",
          description: "Nómina noviembre",
          amount: 900,
          balance: 1490,
          transaction: "2019-12-09T21:30:00",
          realTransaction: "2019-12-09T21:30:00",
          accountId: "1",
        },
        {
          id: "2",
          description: "Alquiler noviembre",
          amount: -400,
          balance: 590,
          transaction: "2019-12-07T11:30:00",
          realTransaction: "2019-12-08T20:00:10",
          accountId: "1",
        },
      ];

      const result = mapMovementListFromApiToVm(movementList);

      expect(result).toEqual([
        {
          id: "1",
          description: "Nómina noviembre",
          amount: 900,
          balance: 1490,
          transaction: new Date("2019-12-09T21:30:00"),
          realTransaction: new Date("2019-12-09T21:30:00"),
        },
        {
          id: "2",
          description: "Alquiler noviembre",
          amount: -400,
          balance: 590,
          transaction: new Date("2019-12-07T11:30:00"),
          realTransaction: new Date("2019-12-08T20:00:10"),
        },
      ]);
    });
  });
});

import * as apiModel from "./api";
import * as viewModel from "./account.vm";
import { mapAccountFromVmToApi } from "./account.mapper";

describe("pages/account/account.mapper specs", () => {
  it("should return an api account with the same type and trimmed name", () => {
    // Arrange
    const account: viewModel.Account = {
      type: "2",
      name: "  Ahorro vacaciones ",
    };

    const expected: apiModel.Account = {
      type: "2",
      name: "Ahorro vacaciones",
    };

    // Act
    const result = mapAccountFromVmToApi(account);

    // Assert
    expect(result).toEqual(expected);
  });
});

import { Account } from "./account.vm";
import { validateForm } from "./account.validation";

describe("pages/account/account.validation specs", () => {
  it("Should return validation succeeded when both fields are informed", () => {
    // Arrange
    const account: Account = {
      type: "1",
      name: "Gastos mes",
    };

    // Act
    const result = validateForm(account);

    // Assert
    expect(result.succeeded).toBeTruthy();
    expect(result.errors.type).toEqual("");
    expect(result.errors.name).toEqual("");
  });

  it("Should return validation failed when type is empty", () => {
    // Arrange
    const account: Account = {
      type: "",
      name: "Gastos mes",
    };

    // Act
    const result = validateForm(account);

    // Assert
    expect(result.succeeded).toBeFalsy();
    expect(result.errors.type).toEqual("Debe elegir un tipo de cuenta");
    expect(result.errors.name).toEqual("");
  });

  it("Should return validation failed when name is empty", () => {
    // Arrange
    const account: Account = {
      type: "1",
      name: "   ",
    };

    // Act
    const result = validateForm(account);

    // Assert
    expect(result.succeeded).toBeFalsy();
    expect(result.errors.type).toEqual("");
    expect(result.errors.name).toEqual("Debe informar el alias");
  });

  it("Should return validation failed when both type and name are empty", () => {
    // Arrange
    const account: Account = {
      type: "",
      name: "",
    };

    // Act
    const result = validateForm(account);

    // Assert
    expect(result.succeeded).toBeFalsy();
    expect(result.errors.type).toEqual("Debe elegir un tipo de cuenta");
    expect(result.errors.name).toEqual("Debe informar el alias");
  });
});

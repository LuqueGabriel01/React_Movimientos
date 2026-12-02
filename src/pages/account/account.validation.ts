import {
  Account,
  AccountFormErrors,
  createEmptyAccountFormErrors,
} from "./account.vm";

interface ValidationResult {
  succeeded: boolean;
  errors: AccountFormErrors;
}

export const validateForm = (account: Account): ValidationResult => {
  let validationResult = {
    succeeded: true,
    errors: createEmptyAccountFormErrors(),
  };

  if (!account.type.trim()) {
    validationResult.errors = {
      ...validationResult.errors,
      type: "Debe elegir un tipo de cuenta",
    };
    validationResult.succeeded = false;
  }

  if (!account.name.trim()) {
    validationResult.errors = {
      ...validationResult.errors,
      name: "Debe informar el alias",
    };
    validationResult.succeeded = false;
  }

  return validationResult;
};

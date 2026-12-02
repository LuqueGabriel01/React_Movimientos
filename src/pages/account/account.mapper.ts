import * as apiModel from "./api";
import * as viewModel from "./account.vm";

export const mapAccountFromVmToApi = (
  account: viewModel.Account
): apiModel.Account => ({
  type: account.type,
  name: account.name.trim(),
});

import * as apiModel from "./api/movement-list.api-model";
import * as viewModel from "./movement-list.vm";

export const mapAccountFromApiToVm = (
  account: apiModel.Account
): viewModel.AccountSummaryVm => ({
  id: account.id,
  alias: account.name,
  iban: account.iban,
  balance: account.balance,
});

export const mapMovementListFromApiToVm = (
  movementList: apiModel.Movement[]
): viewModel.MovementVm[] =>
  movementList.map((movement) => ({
    id: movement.id,
    description: movement.description,
    amount: movement.amount,
    balance: movement.balance,
    transaction: new Date(movement.transaction),
    realTransaction: new Date(movement.realTransaction),
  }));

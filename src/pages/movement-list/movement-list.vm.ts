export interface AccountSummaryVm {
  id: string;
  alias: string;
  iban: string;
  balance: number;
}

export interface MovementVm {
  id: string;
  description: string;
  amount: number;
  balance: number;
  transaction: Date;
  realTransaction: Date;
}

export const createEmptyAccountSummary = (): AccountSummaryVm => ({
  id: "",
  alias: "",
  iban: "",
  balance: 0,
});

export interface Account {
  type: string;
  name: string;
}

export const createEmptyAccount = (): Account => ({
  type: "",
  name: "",
});

export interface AccountFormErrors {
  type: string;
  name: string;
}

export const createEmptyAccountFormErrors = (): AccountFormErrors => ({
  type: "",
  name: "",
});

export interface AccountTypeVm {
  id: string;
  name: string;
}

export const accountTypeList: AccountTypeVm[] = [
  { id: "1", name: "Cuenta corriente" },
  { id: "2", name: "Ahorro" },
];

import React from "react";
import {
  Account,
  AccountFormErrors,
  accountTypeList,
  createEmptyAccount,
  createEmptyAccountFormErrors,
} from "../account.vm";
import { validateForm } from "../account.validation";
import classes from "./account-form.component.module.css";

interface Props {
  onSave: (account: Account) => void;
}

export const AccountFormComponent: React.FC<Props> = ({ onSave }) => {
  const [account, setAccount] = React.useState<Account>(createEmptyAccount());

  const [errors, setErrors] = React.useState<AccountFormErrors>(
    createEmptyAccountFormErrors()
  );

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setAccount({
      ...account,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationResult = validateForm(account);
    setErrors(validationResult.errors);
    if (validationResult.succeeded) {
      onSave(account);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={classes.form}>
      <div className={classes.fields}>
        <label htmlFor="type" className={classes.label}>
          Tipo de cuenta:
        </label>
        <div>
          <select
            id="type"
            name="type"
            value={account.type}
            onChange={handleFieldChange}
            className={`${classes.select} ${
              errors.type ? classes.inputError : ""
            }`}
          >
            <option value="">Seleccionar</option>
            {accountTypeList.map((accountType) => (
              <option key={accountType.id} value={accountType.id}>
                {accountType.name}
              </option>
            ))}
          </select>
          {errors.type && <p className={classes.error}>{errors.type}</p>}
        </div>

        <label htmlFor="name" className={classes.label}>
          Alias:
        </label>
        <div>
          <input
            type="text"
            id="name"
            name="name"
            value={account.name}
            onChange={handleFieldChange}
            className={`${classes.input} ${
              errors.name ? classes.inputError : ""
            }`}
          />
          {errors.name && <p className={classes.error}>{errors.name}</p>}
        </div>
      </div>

      <div className={classes.footer}>
        <button type="submit" className={classes.btnSave}>
          GUARDAR
        </button>
      </div>
    </form>
  );
};

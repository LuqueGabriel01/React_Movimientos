import React from "react";
import { AccountSummaryVm } from "../movement-list.vm";
import { formatCurrency } from "../movement-list.format";
import classes from "./account-summary.component.module.css";

interface Props {
  account: AccountSummaryVm;
}

export const AccountSummaryComponent: React.FC<Props> = (props) => {
  const { account } = props;

  return (
    <section className={classes.root}>
      <div className={classes.accountData}>
        <p>
          <span className={classes.label}>Alias:</span> {account.alias}
        </p>
        <p>
          <span className={classes.label}>IBAN:</span> {account.iban}
        </p>
      </div>
      <div className={classes.balanceBox}>
        <span className={classes.balanceLabel}>SALDO DISPONIBLE</span>
        <span className={classes.balanceValue}>
          {formatCurrency(account.balance)}
        </span>
      </div>
    </section>
  );
};

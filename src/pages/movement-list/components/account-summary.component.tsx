import React from "react";
import { AccountSummaryVm } from "../movement-list.vm";
import classes from "./account-summary.component.module.css";

interface Props {
  account: AccountSummaryVm;
}

export const AccountSummaryComponent: React.FC<Props> = (props) => {
  const { account } = props;

  return (
    <section className={classes.root}>
      <p>Alias: {account.alias}</p>
      <p>IBAN: {account.iban}</p>
    </section>
  );
};

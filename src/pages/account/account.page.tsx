import React from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/layouts";
import { appRoutes } from "@/core/router";
import { Account } from "./account.vm";
import { AccountFormComponent } from "./components";
import { saveAccount } from "./api";
import { mapAccountFromVmToApi } from "./account.mapper";
import classes from "./account.page.module.css";

export const AccountPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSave = (account: Account) => {
    saveAccount(mapAccountFromVmToApi(account))
      .then(() => navigate(appRoutes.accountList))
      .catch(() => alert("No se ha podido guardar la cuenta"));
  };

  return (
    <AppLayout>
      <div className={classes.root}>
        <div className={classes.headerContainer}>
          <h1>Cuenta Bancaria</h1>
        </div>
        <AccountFormComponent onSave={handleSave} />
      </div>
    </AppLayout>
  );
};

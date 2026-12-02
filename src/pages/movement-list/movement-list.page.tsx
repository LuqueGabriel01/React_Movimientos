import React from "react";
import { useParams } from "react-router-dom";
import { AppLayout } from "@/layouts";
import { getAccount, getMovementList } from "./api";
import {
  AccountSummaryVm,
  MovementVm,
  createEmptyAccountSummary,
} from "./movement-list.vm";
import {
  mapAccountFromApiToVm,
  mapMovementListFromApiToVm,
} from "./movement-list.mapper";
import { formatCurrency } from "./movement-list.format";
import {
  AccountSummaryComponent,
  MovementListTableComponent,
} from "./components";
import classes from "./movement-list.page.module.css";

export const MovementListPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [account, setAccount] = React.useState<AccountSummaryVm>(
    createEmptyAccountSummary()
  );
  const [movementList, setMovementList] = React.useState<MovementVm[]>([]);

  React.useEffect(() => {
    let isCurrent = true;

    if (id) {
      Promise.all([getAccount(id), getMovementList(id)]).then(
        ([apiAccount, apiMovementList]) => {
          if (isCurrent) {
            setAccount(mapAccountFromApiToVm(apiAccount));
            setMovementList(mapMovementListFromApiToVm(apiMovementList));
          }
        }
      );
    }

    return () => {
      isCurrent = false;
    };
  }, [id]);

  return (
    <AppLayout>
      <div className={classes.root}>
        <div className={classes.headerContainer}>
          <h1>Saldos y Últimos movimientos</h1>
          <div className={classes.balanceBox}>
            <span className={classes.balanceLabel}>SALDO DISPONIBLE</span>
            <span className={classes.balanceValue}>
              {formatCurrency(account.balance)}
            </span>
          </div>
        </div>
        <AccountSummaryComponent account={account} />
        <MovementListTableComponent movementList={movementList} />
      </div>
    </AppLayout>
  );
};

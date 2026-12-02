import React from "react";
import { MovementVm } from "../movement-list.vm";
import { formatCurrency, formatDate } from "../movement-list.format";
import classes from "./movement-list-item.component.module.css";

interface Props {
  movement: MovementVm;
}

export const MovementListItemComponent: React.FC<Props> = (props) => {
  const { movement } = props;

  return (
    <div className={classes.row}>
      <span className={classes.dataCell}>{formatDate(movement.transaction)}</span>
      <span className={classes.dataCell}>
        {formatDate(movement.realTransaction)}
      </span>
      <span className={classes.dataCell}>{movement.description}</span>
      <span
        className={`${classes.dataCell} ${classes.alignRight} ${classes.bold} ${
          movement.amount < 0 ? classes.negative : ""
        }`}
      >
        {formatCurrency(movement.amount)}
      </span>
      <span className={`${classes.dataCell} ${classes.alignRight}`}>
        {formatCurrency(movement.balance)}
      </span>
    </div>
  );
};

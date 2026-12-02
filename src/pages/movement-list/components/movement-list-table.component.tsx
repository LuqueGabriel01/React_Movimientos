import React from "react";
import { MovementVm } from "../movement-list.vm";
import classes from "./movement-list-table.component.module.css";
import { MovementListItemComponent } from "./movement-list-item.component";

interface Props {
  movementList: MovementVm[];
}

export const MovementListTableComponent: React.FC<Props> = (props) => {
  const { movementList } = props;

  return (
    <div className={classes.gridContainer}>
      <div className={classes.table}>
        <div className={classes.headerTable}>
          <span className={classes.headerCell}>FECHA</span>
          <span className={classes.headerCell}>FECHA VALOR</span>
          <span className={classes.headerCell}>DESCRIPCIÓN</span>
          <span className={`${classes.headerCell} ${classes.alignRight}`}>
            IMPORTE
          </span>
          <span className={`${classes.headerCell} ${classes.alignRight}`}>
            SALDO DISPONIBLE
          </span>
        </div>

        {movementList.map((movement) => (
          <MovementListItemComponent key={movement.id} movement={movement} />
        ))}

        {movementList.length === 0 && (
          <p className={classes.emptyMessage}>
            Esta cuenta no tiene movimientos
          </p>
        )}
      </div>
    </div>
  );
};

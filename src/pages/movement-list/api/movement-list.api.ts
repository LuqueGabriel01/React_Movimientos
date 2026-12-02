import Axios from "axios";
import { Account, Movement } from "./movement-list.api-model";

const urlAccount = `${import.meta.env.VITE_BASE_API_URL}/account`;
const urlMovements = `${import.meta.env.VITE_BASE_API_URL}/movements`;

export const getAccount = (id: string): Promise<Account> =>
  Axios.get<Account>(`${urlAccount}/${id}`).then(({ data }) => data);

export const getMovementList = (accountId: string): Promise<Movement[]> =>
  Axios.get<Movement[]>(urlMovements, { params: { accountId } }).then(
    ({ data }) => data
  );

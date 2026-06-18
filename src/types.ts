export type TxType = "income" | "expense";

export interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: TxType;
}

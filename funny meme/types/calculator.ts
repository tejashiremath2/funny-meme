export interface HistoryItem {
  id: number;
  expression: string;
  result: string;
}

export type Operator = "+" | "-" | "*" | "/";
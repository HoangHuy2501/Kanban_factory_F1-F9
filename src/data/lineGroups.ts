export type LineType =
  | "finishing"
  | "packing"
  | "sock"
  | "cutting"
  | "transfer"
  | "print"
  | "embroidery";

export interface LineGroup {
  code: string;
  cardLabel: string;
  cardSub: string;
  apiKey: string;
  type: LineType;
}

export const LINE_GROUPS: LineGroup[] = [
  {
    code: "def01",
    apiKey: "F1_FINISHING",
    cardLabel: "F1 Finishing",
    cardSub: "Production Line",
    type: "finishing",
  },
  {
    code: "def02",
    apiKey: "F7_FINISHING",
    cardLabel: "F7 Finishing",
    cardSub: "Production Line",
    type: "finishing",
  },
  {
    code: "def03",
    apiKey: "F8A_FINISHING",
    cardLabel: "F8A Finishing",
    cardSub: "Production Line",
    type: "finishing",
  },
  {
    code: "def04",
    apiKey: "F8B_FINISHING",
    cardLabel: "F8B Finishing",
    cardSub: "Production Line",
    type: "finishing",
  },
  {
    code: "def05",
    apiKey: "F9_FINISHING",
    cardLabel: "F9 Finishing",
    cardSub: "Production Line",
    type: "finishing",
  },
  {
    code: "def06",
    apiKey: "F1_PACKING",
    cardLabel: "F1 Packing",
    cardSub: "Packing Line",
    type: "packing",
  },
  {
    code: "def07",
    apiKey: "F7_PACKING",
    cardLabel: "F7 Packing",
    cardSub: "Packing Line",
    type: "packing",
  },
  {
    code: "def08",
    apiKey: "F9-01_PACKING",
    cardLabel: "F9-01 Packing",
    cardSub: "Packing Line",
    type: "packing",
  },
  {
    code: "def09",
    apiKey: "F9-02_PACKING",
    cardLabel: "F9-02 Packing",
    cardSub: "Packing Line",
    type: "packing",
  },
  {
    code: "def10",
    apiKey: "F4_SOCK_KNITTING",
    cardLabel: "F4 Sock Knitting",
    cardSub: "Production Line",
    type: "sock",
  },
  {
    code: "def11",
    apiKey: "F4_SOCK_FINISHING",
    cardLabel: "F4 Sock Finishing",
    cardSub: "Production Line",
    type: "sock",
  },
  {
    code: "def12",
    apiKey: "F2_CUTTING",
    cardLabel: "F2 Cutting",
    cardSub: "Cutting Line",
    type: "cutting",
  },
  {
    code: "def13",
    apiKey: "F2_HEAT_TRANSFER",
    cardLabel: "F2 Heat Transfer",
    cardSub: "Heat Transfer Line",
    type: "transfer",
  },
  {
    code: "def14",
    apiKey: "F5_PRINTING",
    cardLabel: "F5 Printing",
    cardSub: "Printing Line",
    type: "print",
  },
  {
    code: "def15",
    apiKey: "F5_PRINT_FINISHING",
    cardLabel: "F5 Print Finishing",
    cardSub: "Printing Line",
    type: "print",
  },
  {
    code: "def16",
    apiKey: "F4_EMBROIDERY",
    cardLabel: "F4 Embroidery",
    cardSub: "Embroidery Line",
    type: "embroidery",
  },
  {
    code: "def17",
    apiKey: "F4_EMB_FINISHING",
    cardLabel: "F4 Emb Finishing",
    cardSub: "Embroidery Line",
    type: "embroidery",
  },
];

export function getGroup(code: string): LineGroup | undefined {
  return LINE_GROUPS.find((g) => g.code === code);
}

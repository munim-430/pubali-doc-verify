export type CertificateAccountRow = {
  sl: string;
  accountNumber: string;
  openDate: string;
  accountType: string;
  balanceBdt: string;
  balanceUsd: string;
};

export type BankCertificateRecord = {
  accountHolderName: string;
  certificateId: string;
  date: string;
  rows: CertificateAccountRow[];
  totalBdt: string;
  totalUsd: string;
};

export const siddikurRahmanCertificate: BankCertificateRecord = {
  accountHolderName: "Md Siddikur Rahman",
  certificateId: "226345234",
  date: "15 November, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "4319101057035",
      openDate: "04 October, 2026",
      accountType: "Savings Bank Account",
      balanceBdt: "৳27,56,440.00",
      balanceUsd: "22,053.23",
    },
  ],
  totalBdt: "৳27,56,440.00",
  totalUsd: "22,053.23",
};

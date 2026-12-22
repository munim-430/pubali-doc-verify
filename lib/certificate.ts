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
      openDate: "04 October, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳27,56,440.00",
      balanceUsd: "22,053.23",
    },
  ],
  totalBdt: "৳27,56,440.00",
  totalUsd: "22,053.23",
};

export const syedaAyeshaIslamCertificate: BankCertificateRecord = {
  accountHolderName: "Syeda Ayesha Islam",
  certificateId: "656544564",
  date: "02 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "1690101207655",
      openDate: "27 October, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳27,18,679.25",
      balanceUsd: "21,793.02",
    },
  ],
  totalBdt: "৳27,18,679.25",
  totalUsd: "21,793.02",
};

export const mostShakilaSultanaCertificate: BankCertificateRecord = {
  accountHolderName: "Most Shakila Sultana",
  certificateId: "243644433",
  date: "03 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "1337101160023",
      openDate: "01 October, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳26,70,142.76",
      balanceUsd: "21,403.95",
    },
  ],
  totalBdt: "৳26,70,142.76",
  totalUsd: "21,403.95",
};

export const mdMainulIslamCertificate: BankCertificateRecord = {
  accountHolderName: "Md. Mainul Islam",
  certificateId: "242636636",
  date: "01 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "1337101160488",
      openDate: "08 October, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳26,58,886.57",
      balanceUsd: "21,313.72",
    },
  ],
  totalBdt: "৳26,58,886.57",
  totalUsd: "21,313.72",
};

export const mdAfazUddinCertificate: BankCertificateRecord = {
  accountHolderName: "Md. Afaz Uddin",
  certificateId: "556224453",
  date: "01 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "6110101008616",
      openDate: "26 October, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳26,56,304.25",
      balanceUsd: "21,293.02",
    },
  ],
  totalBdt: "৳26,56,304.25",
  totalUsd: "21,293.02",
};

export const mstFerdosiBegumCertificate: BankCertificateRecord = {
  accountHolderName: "Mst. Ferdosi Begum",
  certificateId: "646433466",
  date: "03 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "1337101139354",
      openDate: "30 January, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳26,31,309.34",
      balanceUsd: "21,092.66",
    },
  ],
  totalBdt: "৳26,31,309.34",
  totalUsd: "21,092.66",
};

export const bengalTilesAndSanitaryCertificate: BankCertificateRecord = {
  accountHolderName: "Md. Elias Hossahn",
  certificateId: "666322255",
  date: "08 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "618201004165",
      openDate: "06 December, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳26,04,952.16",
      balanceUsd: "20,881.38",
    },
  ],
  totalBdt: "৳26,04,952.16",
  totalUsd: "20,881.38",
};

export const hasanKabirCertificate: BankCertificateRecord = {
  accountHolderName: "Hasan Kabir",
  certificateId: "562262325",
  date: "01 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "1337101159343",
      openDate: "21 September, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳25,64,942.34",
      balanceUsd: "20,560.66",
    },
  ],
  totalBdt: "৳25,64,942.34",
  totalUsd: "20,560.66",
};

export const nazmaBegumCertificate: BankCertificateRecord = {
  accountHolderName: "Nazma Begum",
  certificateId: "466442644",
  date: "09 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "0289101150651",
      openDate: "07 December, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳25,24,213.56",
      balanceUsd: "20,256.91",
    },
  ],
  totalBdt: "৳25,24,213.56",
  totalUsd: "20,256.91",
};

export const mdRihadulLatuCertificate: BankCertificateRecord = {
  accountHolderName: "Md Rihadul (Latu)",
  certificateId: "345426443",
  date: "02 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "2117101180100",
      openDate: "02 December, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳25,24,213.56",
      balanceUsd: "20,256.91",
    },
  ],
  totalBdt: "৳25,24,213.56",
  totalUsd: "20,256.91",
};

export const taslimaAkterCertificate: BankCertificateRecord = {
  accountHolderName: "Taslima Akter",
  certificateId: "445426223",
  date: "14 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "6301101008906",
      openDate: "04 November, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳26,06,782.42",
      balanceUsd: "20,904.43",
    },
  ],
  totalBdt: "৳26,06,782.42",
  totalUsd: "20,904.43",
};

export const nityanandaSutradharCertificate: BankCertificateRecord = {
  accountHolderName: "Nityananda Sutradhar",
  certificateId: "433246423",
  date: "15 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "1339101145698",
      openDate: "09 March, 2025",
      accountType: "Savings Bank Account",
      balanceBdt: "৳26,66,382.79",
      balanceUsd: "21,382.38",
    },
  ],
  totalBdt: "৳26,66,382.79",
  totalUsd: "21,382.38",
};

export const mdJahangirAlomCertificate: BankCertificateRecord = {
  accountHolderName: "Md Jahangir Alom",
  certificateId: "424634664",
  date: "17 December, 2026",
  rows: [
    {
      sl: "1",
      accountNumber: "0841101247967",
      openDate: "27 September, 2026",
      accountType: "Savings Bank Account",
      balanceBdt: "৳27,73,824.65",
      balanceUsd: "22,243.98",
    },
  ],
  totalBdt: "৳27,73,824.65",
  totalUsd: "22,243.98",
};

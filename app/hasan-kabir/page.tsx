import BankCertificatePage from "@/components/BankCertificatePage";
import { hasanKabirCertificate } from "@/lib/certificate";

export default function HasanKabirPage() {
  return <BankCertificatePage record={hasanKabirCertificate} />;
}

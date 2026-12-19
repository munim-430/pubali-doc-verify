import BankCertificatePage from "@/components/BankCertificatePage";
import { taslimaAkterCertificate } from "@/lib/certificate";

export default function TaslimaAkterPage() {
  return <BankCertificatePage record={taslimaAkterCertificate} />;
}

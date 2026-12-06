import BankCertificatePage from "@/components/BankCertificatePage";
import { mostShakilaSultanaCertificate } from "@/lib/certificate";

export default function MostShakilaSultanaSolvencyPage() {
  return <BankCertificatePage record={mostShakilaSultanaCertificate} />;
}

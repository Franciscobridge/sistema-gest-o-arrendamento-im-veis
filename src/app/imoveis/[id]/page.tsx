import { notFound } from "next/navigation";
import ImovelDetalhePage from "./ImovelDetalhePage";

// IDs válidos (deve espelhar as chaves do IMOVEIS no componente client)
const VALID_IDS = ["1", "2", "3", "4", "5", "6"];

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!VALID_IDS.includes(id)) {
    notFound();
  }

  return <ImovelDetalhePage id={id} />;
}
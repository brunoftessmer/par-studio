import { redirect } from "next/navigation";
import { obterUsuarioAtual } from "@/lib/auth/session";

export default async function Home() {
  const usuario = await obterUsuarioAtual();
  redirect(usuario ? "/painel" : "/login");
}

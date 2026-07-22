import { redirect } from "next/navigation";
import { obterUsuarioAtual } from "@/lib/auth/session";

export async function exigirAdministrador() {
  const usuario = await obterUsuarioAtual();

  if (!usuario) {
    redirect("/login");
  }

  if (usuario.perfil !== "ADMINISTRADOR") {
    redirect("/painel");
  }

  return usuario;
}

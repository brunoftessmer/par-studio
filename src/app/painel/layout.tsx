import Link from "next/link";
import { redirect } from "next/navigation";
import { obterUsuarioAtual } from "@/lib/auth/session";
import { LogoutButton } from "./logout-button";

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  const usuario = await obterUsuarioAtual();
  if (!usuario) {
    redirect("/login");
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between border-b border-border bg-white px-6 py-4">
        <div className="flex items-center gap-8">
          <div>
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">PAR</p>
            <p className="text-sm text-muted">Olá, {usuario.nome}</p>
          </div>

          {usuario.perfil === "ADMINISTRADOR" && (
            <nav className="flex items-center gap-4">
              <Link
                href="/painel/instrutores"
                className="text-sm font-medium text-foreground hover:text-primary"
              >
                Instrutores
              </Link>
            </nav>
          )}
        </div>

        <LogoutButton />
      </header>

      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}

import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { CadastroAdministradorForm } from "./cadastro-administrador-form";

export const metadata: Metadata = {
  title: "Criar conta de administrador — PAR",
};

export default function CadastroAdministradorPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">PAR</p>
          <h1 className="mt-2 text-2xl font-semibold text-foreground">
            Criar conta de administrador
          </h1>
          <p className="mt-2 text-sm text-muted">
            Essa é a primeira conta do estúdio no sistema. Com ela você poderá cadastrar
            instrutores, alunos e acompanhar toda a gestão.
          </p>
        </div>

        <Card>
          <CadastroAdministradorForm />
        </Card>
      </div>
    </div>
  );
}

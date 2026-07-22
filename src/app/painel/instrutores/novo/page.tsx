import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { exigirAdministrador } from "@/lib/auth/exigir-administrador";
import { CadastroInstrutorForm } from "./cadastro-instrutor-form";

export const metadata: Metadata = {
  title: "Novo instrutor — PAR",
};

export default async function NovoInstrutorPage() {
  await exigirAdministrador();

  return (
    <div className="flex flex-1 justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-foreground">Novo instrutor</h1>
          <p className="mt-1 text-sm text-muted">
            Crie o acesso do instrutor. Ele vai entrar no sistema com CPF e senha.
          </p>
        </div>

        <Card>
          <CadastroInstrutorForm />
        </Card>
      </div>
    </div>
  );
}

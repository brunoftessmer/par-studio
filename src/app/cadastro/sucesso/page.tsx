import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Cadastro concluído — PAR",
};

export default function CadastroSucessoPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <Card className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success">
            ✓
          </div>
          <h1 className="mt-4 text-xl font-semibold text-foreground">
            Conta de administrador criada
          </h1>
          <p className="mt-2 text-sm text-muted">
            O cadastro foi concluído com sucesso. O próximo passo é fazer login para começar a
            configurar o estúdio.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            Ir para o login
          </Link>
        </Card>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Card } from "@/components/ui/card";
import { obterUsuarioAtual } from "@/lib/auth/session";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Entrar — PAR",
};

export default async function LoginPage() {
  const usuario = await obterUsuarioAtual();
  if (usuario) {
    redirect("/painel");
  }

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">PAR</p>
          <h1 className="mt-2 text-2xl font-semibold text-foreground">Entrar</h1>
          <p className="mt-2 text-sm text-muted">
            Acesse o sistema de gestão do seu estúdio de pilates.
          </p>
        </div>

        <Card>
          <LoginForm />
        </Card>

        <p className="mt-6 text-center text-sm text-muted">
          Ainda não tem conta?{" "}
          <Link href="/cadastro" className="font-medium text-primary hover:underline">
            Criar conta de administrador
          </Link>
        </p>
      </div>
    </div>
  );
}

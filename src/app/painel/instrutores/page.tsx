import type { Metadata } from "next";
import Link from "next/link";
import { exigirAdministrador } from "@/lib/auth/exigir-administrador";
import { prisma } from "@/lib/prisma";
import { formatarCpf } from "@/lib/cpf";

export const metadata: Metadata = {
  title: "Instrutores — PAR",
};

const formatadorData = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });

export default async function InstrutoresPage() {
  await exigirAdministrador();

  const instrutores = await prisma.usuario.findMany({
    where: { perfil: "INSTRUTOR" },
    select: { id: true, nome: true, cpf: true, dataNascimento: true },
    orderBy: { nome: "asc" },
  });

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-foreground">Instrutores</h1>
        <Link
          href="/painel/instrutores/novo"
          className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          Novo instrutor
        </Link>
      </div>

      {instrutores.length === 0 ? (
        <div className="rounded-lg border border-border bg-white p-8 text-center text-sm text-muted">
          Nenhum instrutor cadastrado ainda.
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Nome</th>
                <th className="px-4 py-3 font-medium">CPF</th>
                <th className="px-4 py-3 font-medium">Data de nascimento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {instrutores.map((instrutor) => (
                <tr key={instrutor.id}>
                  <td className="px-4 py-3 text-foreground">{instrutor.nome}</td>
                  <td className="px-4 py-3 text-muted">
                    {instrutor.cpf ? formatarCpf(instrutor.cpf) : "—"}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {instrutor.dataNascimento
                      ? formatadorData.format(instrutor.dataNascimento)
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

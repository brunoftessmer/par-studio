import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { obterUsuarioAtual } from "@/lib/auth/session";
import { cadastroInstrutorSchema } from "@/lib/validations/instrutor";
import { normalizarCpf } from "@/lib/cpf";

const SALT_ROUNDS = 12;

async function exigirAdministradorApi() {
  const usuario = await obterUsuarioAtual();
  if (!usuario) {
    return { erro: NextResponse.json({ erro: "Não autenticado." }, { status: 401 }) };
  }
  if (usuario.perfil !== "ADMINISTRADOR") {
    return { erro: NextResponse.json({ erro: "Acesso restrito ao administrador." }, { status: 403 }) };
  }
  return { usuario };
}

export async function POST(request: Request) {
  const autorizacao = await exigirAdministradorApi();
  if (autorizacao.erro) return autorizacao.erro;

  const corpo = await request.json();
  const resultado = cadastroInstrutorSchema.safeParse(corpo);

  if (!resultado.success) {
    return NextResponse.json(
      { erro: "Dados inválidos.", detalhes: resultado.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { nome, cpf, dataNascimento, senha } = resultado.data;
  const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);

  try {
    const instrutor = await prisma.usuario.create({
      data: {
        nome,
        cpf: normalizarCpf(cpf),
        dataNascimento: new Date(dataNascimento),
        senhaHash,
        perfil: "INSTRUTOR",
      },
      select: { id: true, nome: true, cpf: true, dataNascimento: true },
    });

    return NextResponse.json({ instrutor }, { status: 201 });
  } catch (erro) {
    if (erro instanceof Prisma.PrismaClientKnownRequestError && erro.code === "P2002") {
      return NextResponse.json({ erro: "Já existe um cadastro com esse CPF." }, { status: 409 });
    }

    console.error(erro);
    return NextResponse.json(
      { erro: "Não foi possível concluir o cadastro. Tente novamente." },
      { status: 500 },
    );
  }
}

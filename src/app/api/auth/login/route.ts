import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations/login";
import { criarSessao } from "@/lib/auth/session";
import { normalizarCpf } from "@/lib/cpf";

export async function POST(request: Request) {
  const corpo = await request.json();
  const resultado = loginSchema.safeParse(corpo);

  if (!resultado.success) {
    return NextResponse.json(
      { erro: "Dados inválidos.", detalhes: resultado.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { identificador, senha } = resultado.data;
  const ehEmail = identificador.includes("@");

  const usuario = await prisma.usuario.findUnique({
    where: ehEmail
      ? { email: identificador.toLowerCase() }
      : { cpf: normalizarCpf(identificador) },
  });

  const senhaConfere = usuario ? await bcrypt.compare(senha, usuario.senhaHash) : false;

  if (!usuario || !senhaConfere) {
    return NextResponse.json({ erro: "Credenciais incorretas." }, { status: 401 });
  }

  await criarSessao(usuario.id);

  return NextResponse.json({
    usuario: { id: usuario.id, nome: usuario.nome, perfil: usuario.perfil },
  });
}

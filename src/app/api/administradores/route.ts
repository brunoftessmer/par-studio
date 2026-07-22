import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { cadastroAdministradorSchema } from "@/lib/validations/administrador";

const SALT_ROUNDS = 12;

export async function POST(request: Request) {
  const corpo = await request.json();
  const resultado = cadastroAdministradorSchema.safeParse(corpo);

  if (!resultado.success) {
    return NextResponse.json(
      { erro: "Dados inválidos.", detalhes: resultado.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { nome, nomeEstudio, email, senha } = resultado.data;
  const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);

  try {
    const administrador = await prisma.usuario.create({
      data: {
        nome,
        nomeEstudio: nomeEstudio || null,
        email: email.toLowerCase(),
        senhaHash,
        perfil: "ADMINISTRADOR",
      },
      select: { id: true, nome: true, email: true, nomeEstudio: true },
    });

    return NextResponse.json({ administrador }, { status: 201 });
  } catch (erro) {
    if (erro instanceof Prisma.PrismaClientKnownRequestError && erro.code === "P2002") {
      return NextResponse.json(
        { erro: "Já existe um cadastro com esse e-mail." },
        { status: 409 },
      );
    }

    console.error(erro);
    return NextResponse.json(
      { erro: "Não foi possível concluir o cadastro. Tente novamente." },
      { status: 500 },
    );
  }
}

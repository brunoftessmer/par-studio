import { z } from "zod";
import { cpfValido } from "@/lib/cpf";

function idadeEmAnos(dataNascimento: Date) {
  const hoje = new Date();
  let idade = hoje.getFullYear() - dataNascimento.getFullYear();
  const aindaNaoFezAniversarioEsteAno =
    hoje.getMonth() < dataNascimento.getMonth() ||
    (hoje.getMonth() === dataNascimento.getMonth() && hoje.getDate() < dataNascimento.getDate());
  if (aindaNaoFezAniversarioEsteAno) idade--;
  return idade;
}

export const cadastroInstrutorSchema = z
  .object({
    nome: z.string().trim().min(2, "Informe o nome completo."),
    cpf: z.string().refine(cpfValido, "Informe um CPF válido."),
    dataNascimento: z
      .string()
      .min(1, "Informe a data de nascimento.")
      .refine((valor) => !Number.isNaN(Date.parse(valor)), "Data de nascimento inválida.")
      .refine(
        (valor) => new Date(valor) <= new Date(),
        "A data de nascimento não pode ser no futuro.",
      )
      .refine(
        (valor) => idadeEmAnos(new Date(valor)) >= 18,
        "O instrutor precisa ser maior de idade.",
      ),
    senha: z.string().min(8, "A senha precisa ter pelo menos 8 caracteres."),
    confirmarSenha: z.string(),
  })
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não coincidem.",
    path: ["confirmarSenha"],
  });

export type CadastroInstrutorInput = z.infer<typeof cadastroInstrutorSchema>;

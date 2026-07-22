import { z } from "zod";

export const cadastroAdministradorSchema = z
  .object({
    nome: z
      .string()
      .trim()
      .min(2, "Informe o nome completo."),
    nomeEstudio: z.string().trim().max(120).optional().or(z.literal("")),
    email: z.email("Informe um e-mail válido."),
    senha: z
      .string()
      .min(8, "A senha precisa ter pelo menos 8 caracteres."),
    confirmarSenha: z.string(),
  })
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não coincidem.",
    path: ["confirmarSenha"],
  });

export type CadastroAdministradorInput = z.infer<typeof cadastroAdministradorSchema>;

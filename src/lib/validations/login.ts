import { z } from "zod";
import { cpfValido } from "@/lib/cpf";

export const loginSchema = z.object({
  identificador: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail ou CPF.")
    .refine((valor) => z.email().safeParse(valor).success || cpfValido(valor), {
      message: "Informe um e-mail ou CPF válido.",
    }),
  senha: z.string().min(1, "Informe sua senha."),
});

export type LoginInput = z.infer<typeof loginSchema>;

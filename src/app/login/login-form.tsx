"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Alert } from "@/components/ui/alert";
import { loginSchema, type LoginInput } from "@/lib/validations/login";

export function LoginForm() {
  const router = useRouter();
  const [erroServidor, setErroServidor] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(dados: LoginInput) {
    setErroServidor(null);

    const resposta = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
      const corpo = await resposta.json().catch(() => null);
      setErroServidor(corpo?.erro ?? "Não foi possível entrar. Tente novamente.");
      return;
    }

    router.push("/painel");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      {erroServidor && <Alert variant="danger">{erroServidor}</Alert>}

      <Field label="E-mail ou CPF" error={errors.identificador?.message}>
        {(id) => (
          <Input
            id={id}
            autoComplete="username"
            hasError={!!errors.identificador}
            {...register("identificador")}
          />
        )}
      </Field>

      <Field label="Senha" error={errors.senha?.message}>
        {(id) => (
          <Input
            id={id}
            type="password"
            autoComplete="current-password"
            hasError={!!errors.senha}
            {...register("senha")}
          />
        )}
      </Field>

      <Button type="submit" isLoading={isSubmitting} className="mt-2 w-full">
        Entrar
      </Button>
    </form>
  );
}

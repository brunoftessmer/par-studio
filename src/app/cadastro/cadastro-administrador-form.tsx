"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Alert } from "@/components/ui/alert";
import {
  cadastroAdministradorSchema,
  type CadastroAdministradorInput,
} from "@/lib/validations/administrador";

export function CadastroAdministradorForm() {
  const router = useRouter();
  const [erroServidor, setErroServidor] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CadastroAdministradorInput>({
    resolver: zodResolver(cadastroAdministradorSchema),
  });

  async function onSubmit(dados: CadastroAdministradorInput) {
    setErroServidor(null);

    const resposta = await fetch("/api/administradores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
      const corpo = await resposta.json().catch(() => null);
      setErroServidor(corpo?.erro ?? "Não foi possível concluir o cadastro. Tente novamente.");
      return;
    }

    router.push("/cadastro/sucesso");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      {erroServidor && <Alert variant="danger">{erroServidor}</Alert>}

      <Field label="Nome completo" error={errors.nome?.message}>
        {(id) => (
          <Input id={id} autoComplete="name" hasError={!!errors.nome} {...register("nome")} />
        )}
      </Field>

      <Field label="Nome do estúdio" optional error={errors.nomeEstudio?.message}>
        {(id) => (
          <Input id={id} autoComplete="organization" {...register("nomeEstudio")} />
        )}
      </Field>

      <Field label="E-mail" error={errors.email?.message}>
        {(id) => (
          <Input
            id={id}
            type="email"
            autoComplete="email"
            hasError={!!errors.email}
            {...register("email")}
          />
        )}
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Senha" hint="Mínimo de 8 caracteres." error={errors.senha?.message}>
          {(id) => (
            <Input
              id={id}
              type="password"
              autoComplete="new-password"
              hasError={!!errors.senha}
              {...register("senha")}
            />
          )}
        </Field>

        <Field label="Confirmar senha" error={errors.confirmarSenha?.message}>
          {(id) => (
            <Input
              id={id}
              type="password"
              autoComplete="new-password"
              hasError={!!errors.confirmarSenha}
              {...register("confirmarSenha")}
            />
          )}
        </Field>
      </div>

      <Button type="submit" isLoading={isSubmitting} className="mt-2 w-full">
        Criar conta de administrador
      </Button>
    </form>
  );
}

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Alert } from "@/components/ui/alert";
import { formatarCpf } from "@/lib/cpf";
import {
  cadastroInstrutorSchema,
  type CadastroInstrutorInput,
} from "@/lib/validations/instrutor";

export function CadastroInstrutorForm() {
  const router = useRouter();
  const [erroServidor, setErroServidor] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CadastroInstrutorInput>({
    resolver: zodResolver(cadastroInstrutorSchema),
  });

  const { onChange: onCpfChange, ...registroCpf } = register("cpf");

  async function onSubmit(dados: CadastroInstrutorInput) {
    setErroServidor(null);

    const resposta = await fetch("/api/instrutores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
      const corpo = await resposta.json().catch(() => null);
      setErroServidor(corpo?.erro ?? "Não foi possível concluir o cadastro. Tente novamente.");
      return;
    }

    router.push("/painel/instrutores");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      {erroServidor && <Alert variant="danger">{erroServidor}</Alert>}

      <Field label="Nome completo" error={errors.nome?.message}>
        {(id) => (
          <Input id={id} autoComplete="name" hasError={!!errors.nome} {...register("nome")} />
        )}
      </Field>

      <Field label="CPF" error={errors.cpf?.message}>
        {(id) => (
          <Input
            id={id}
            inputMode="numeric"
            placeholder="000.000.000-00"
            hasError={!!errors.cpf}
            onChange={(evento) => {
              evento.target.value = formatarCpf(evento.target.value);
              onCpfChange(evento);
            }}
            {...registroCpf}
          />
        )}
      </Field>

      <Field label="Data de nascimento" error={errors.dataNascimento?.message}>
        {(id) => (
          <Input
            id={id}
            type="date"
            hasError={!!errors.dataNascimento}
            {...register("dataNascimento")}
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
        Cadastrar instrutor
      </Button>
    </form>
  );
}

# Requisitos — Sistema PAR para Estúdios de Pilates

> Rascunho inicial, baseado no TCC de 2019 ("Software para o Controle de Exercícios de Pilates") + nas dores já mapeadas para o público de estúdios de pilates. Este documento é ponto de partida — deve ser validado e ajustado após a visita de diagnóstico ao primeiro estúdio.

## Contexto

O sistema é o principal produto da PAR para estúdios de pilates: substitui controles manuais (papel, planilha, WhatsApp) por uma ferramenta única de gestão do estúdio. Cobre tanto o que já havia sido validado em 2019 (controle de exercícios e evolução de pacientes) quanto as dores adicionais identificadas agora (agendamento e pagamentos).

## Perfis de usuário

- **Administrador/dono do estúdio**: acesso completo — cadastros, relatórios, financeiro
- **Instrutor**: acessa e atualiza fichas de evolução, agenda de aulas, cadastra exercícios
- **Aluno/paciente**: acesso restrito (opcional nesta fase) — visualizar agenda e relatório de evolução

## Requisitos funcionais

### Herdados do TCC (2019), já validados com estúdio real
- RF01: Cadastrar perfis de instrutores
- RF02: Cadastrar alunos/pacientes (dados pessoais, responsável, idade)
- RF03: Cadastrar exercícios
- RF04: Consultar e atualizar ficha de evolução (histórico clínico, evolução por sessão, observações do instrutor)
- RF05: Realizar login de usuário (por perfil)
- RF06: Emitir relatórios de evolução do aluno

### Novos, a partir das dores mapeadas nesta fase
- RF07: Agendar aulas, com suporte a recorrência (plano fixo semanal/mensal)
- RF08: Confirmar presença / registrar falta em cada aula agendada
- RF09: Controlar status de pagamento por aluno (pago, pendente, atrasado)
- RF10: Enviar lembrete automático de aula (ex: WhatsApp, no dia anterior)
- RF11: Enviar lembrete automático de pagamento pendente/atrasado
- RF12: Emitir relatório financeiro (inadimplência, receita por período)

## Requisitos não funcionais

- RNF01 - Usabilidade: layout responsivo, mobile-first (instrutor deve conseguir usar no celular/tablet durante a aula)
- RNF02 - Segurança: acesso à ficha de evolução restrito ao instrutor responsável e ao administrador (dado de saúde)
- RNF03 - Privacidade: atenção a boas práticas de LGPD desde o design, por lidar com dado de saúde de aluno
- RNF04 - Simplicidade: interface simples, sem jargão técnico, pensada para equipe pequena e não necessariamente técnica
- RNF05 - Stack: a definir na construção (não reaproveitar a stack do TCC de 2019 — projeto será construído do zero, provavelmente com apoio do Claude Code)

## Entidades principais (referência do TCC, a revalidar)

- **Paciente/Aluno**: dados pessoais, responsável (se aplicável), plano/pacote
- **Instrutor**: dados de cadastro, login
- **Ficha de evolução**: vinculada ao aluno, com histórico e evolução por sessão (queixa inicial, diagnóstico, exercícios realizados, observações)
- **Exercício**: cadastro de exercícios disponíveis
- **Agenda/Aula** *(novo)*: horário, recorrência, instrutor responsável, lista de alunos
- **Pagamento** *(novo)*: aluno, status, valor, data

## Em aberto — validar na visita de diagnóstico

- Confirmar se o estúdio já usa alguma ferramenta de agendamento hoje (mesmo informal) e como funciona
- Confirmar como é feito hoje o controle de pagamento (planilha, caderno, app)
- Confirmar se há mais de um instrutor por estúdio, e se cada um só vê seus próprios alunos
- Confirmar se a ficha de evolução é usada/pedida por fisioterapeuta parceiro externo (afeta requisito de exportação/compartilhamento)

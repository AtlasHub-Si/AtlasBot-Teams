---
name: "member-onboarding-sync"
description: "Sincroniza novas entradas e vendas de Whop, Hotmart e Stripe com Discord/AtlasClub e AtlasDesk-Suite CRM com boas-vindas auditáveis."
---

# Skill: `member-onboarding-sync`

**Resumo:** Garante onboarding sem atrito para cada novo membro gratuito ou pagante (Whop, Hotmart, Stripe), sincronizando cargos no Discord/AtlasClub e notificando a equipe interna.  
**Quando usar:** A cada novo evento de assinatura, compra única ou entrada gratuita na comunidade.

## Processo Operacional
1. Ler o evento autenticado (chaves read-only / webhook assinado) de Whop, Hotmart ou Stripe contendo produto, valor, moeda, idioma e contato.
2. Atualizar o status do membro no **AtlasDesk-Suite CRM** (`lead` → `membro_free` ou `membro_vip`) preservando histórico de códigos comentados anteriormente.
3. Postar alerta conciso de receita/entrada no canal interno da equipe (ex.: `[Whop · VIP] Novo membro — Pack Atlas-WorkForce PT-BR`).
4. Verificar atribuição de cargo/acesso no Discord ou AtlasClub e enviar mensagem de boas-vindas com o passo a passo de 3 minutos para instalar a primeira equipe no AtlasBot.
5. Agendar checkpoint de 7 dias (pausado/supervisionado) para verificar se o membro conseguiu rodar a primeira equipe.

## Entregável Obrigatório
Ficha atualizada no CRM + confirmação de acesso liberado + alerta interno limpo sem exposição de dados sensíveis.

## Guardrails (Nunca Fazer)
Nunca publicar e-mail completo, telefone ou dados de pagamento em canais públicos; nunca alterar cobranças ou emitir reembolsos sem aprovação humana explícita.

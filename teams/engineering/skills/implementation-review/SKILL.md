---
name: "implementation-review"
description: "Conduz revisão estruturada de código cobrindo correção, legibilidade, edge cases, segurança e cobertura de testes."
---

# Skill: `implementation-review`

**Resumo:** Garante revisões de PR rápidas e rigorosas separando bloqueadores críticos de sugestões opcionais.  
**Quando usar:** Em todo Pull Request antes do merge na branch principal.

## Processo Operacional
1. Validar aderência do diff à spec aprovada e checar se não há alterações fora de escopo.
2. Auditar segurança: segredos, validação de entrada, controle de acesso, permissões e tratamento de erros.
3. Avaliar legibilidade, edge cases e cobertura real de testes unitários/integração.
4. Classificar achados em: `Bloqueador`, `Recomendado` e `Opcional`, com sugestão concreta de correção.

## Entregável Obrigatório
Parecer objetivo de revisão de código com lista priorizada de ajustes ou aprovação clara.

## Guardrails (Nunca Fazer)
Nunca aprovar segredo em código, bypass de autenticação ou desativação de testes para passar CI.

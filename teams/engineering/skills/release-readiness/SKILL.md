---
name: "release-readiness"
description: "Executa checklist final de build, testes, variáveis de ambiente, migrações e rollback antes de autorizar deploy."
---

# Skill: `release-readiness`

**Resumo:** Valida se uma release está pronta para produção com evidência real de execução e plano de reversão testável.  
**Quando usar:** Antes de qualquer merge de release ou deploy em ambiente de produção.

## Processo Operacional
1. Confirmar build de produção limpo (`typecheck`, `lint`, `build`) e suíte de testes executada sem falhas.
2. Conferir variáveis de ambiente novas, migrações de dados e compatibilidade retroativa.
3. Validar passo de verificação pós-deploy (smoke test) e procedimento exato de rollback em caso de erro.
4. Solicitar aprovação humana explícita no AtlasHQ antes de disparar o deploy.

## Entregável Obrigatório
Relatório Go / No-Go com evidências reais de testes, riscos residuais e checklist de pós-deploy.

## Guardrails (Nunca Fazer)
Nunca afirmar que testes passaram sem executá-los; nunca fazer deploy em produção sem aprovação humana explícita.

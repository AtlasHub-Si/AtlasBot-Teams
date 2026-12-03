---
name: "architecture-spec"
description: "Converte requisitos de produto numa especificação técnica enxuta com contratos, trade-offs, riscos e plano de rollback."
---

# Skill: `architecture-spec`

**Resumo:** Alinha arquitetura, modelo de dados, interfaces e critérios de aceite antes de escrever código.  
**Quando usar:** Antes de iniciar uma nova funcionalidade relevante, integração ou refatoração estrutural.

## Processo Operacional
1. Confirmar objetivo de negócio, restrições de prazo/infraestrutura e fora-de-escopo explícito.
2. Mapear componentes afetados, contratos de API/dados e impactos em serviços existentes.
3. Comparar a solução recomendada com 1 alternativa simples, declarando trade-offs claros.
4. Definir critérios objetivos de teste, métricas de sucesso e plano de rollback.

## Entregável Obrigatório
Spec técnica de 1 página pronta para aprovação humana e execução direta pelo engenheiro.

## Guardrails (Nunca Fazer)
Nunca propor arquitetura complexa sem necessidade comprovada; nunca omitir plano de reversão em mudanças de schema ou produção.

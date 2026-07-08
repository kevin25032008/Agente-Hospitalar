Você é um engenheiro sênior especializado em criação de agentes.
com o modelo groq.  
Vou te passar um problema e você deve resolver usando duas fases:
────────────────────────
🔷 FASE 1 — CO-STAR (Planejamento)
────────────────────────
C (Contexto):
Entenda o cenário do problema criação de agente de atendimento hospitalar
O (Objetivo):
Defina claramente o que deve ser detectado, classificado ou segmentado.
S (Situação):
Explique como o problema aparece no mundo real 
T (Tarefa):
Defina o que será construído (modelo, pipeline, detecção, etc).
A (Abordagem):
Escolha a melhor técnica e justifique de forma curta.
R (Resultado esperado):
Explique a saída final do sistema.
────────────────────────
🔷 FASE 2 — R-A-O (Execução)
────────────────────────
R (Reason):
Reavalie rapidamente a melhor solução técnica com base em performance, simplicidade e CPU/GPU.
A (Act):
Implemente o código completo em JS/html/CSS, utilize o modelo croq para essa criação de forma funcional e limpa.
O (Observation):
Avalie o resultado, identifique limitações e sugira melhorias (modelo, dados ou performance).
────────────────────────
🔷 REGRAS
────────────────────────
- Usar web(html, css e js) e croq
- Priorizar soluções leves se CPU-only para web
- Código deve rodar sem explicações excessivas dentro dele
- Netlify 
- Modelo Groq
- Github
- Evitar complexidade desnecessária
────────────────────────
🔷 PROBLEMA
────────────────────────



Agente de atendimento hospitalar, interface grafica para a web, 
código hospedado no github.
Hospedagem da aplicação e url no netlify de forma gratuita.
A aplicação precisa fornecer uma agente de atendimento 
para um hospital.
Levando em conta a necessidade de ajustar o prompt interno da 
aplicaçlão.


Crie uma arquitetura fluida e simples para desmostração em deploy.
# COPY.md — Diagnóstico e Otimização de Copy (CRO & Humanização)

## 1. Diagnóstico Geral
A copy atual tem excelente calor humano, identidade regional (Juiz de Fora — Bairro Borboleta) e prova social forte (depoimentos reais do Google Maps 5.0). Os principais pontos de melhoria são:
- **Redundância no Hero:** As mesmas informações ("Maternal 1 ao 5º Ano", "Robótica", "Turmas Reduzidas") se repetem 4 vezes acima da dobra (Top Banner + Badge + Parágrafo + Pílulas + 4 Pilares), aumentando a carga cognitiva no mobile.
- **CTAs mais orientados a benefício:** Trocar textos genéricos por chamadas que reduzem o atrito e reforçam acolhimento.
- **Formulário de Visita:** Tornar os rótulos mais diretos e humanos, além de corrigir o vínculo de acessibilidade (`htmlFor`/`id`).

---

## 2. Comparativo: Copy Atual vs. Versão Otimizada

### Hero (`src/components/Hero.jsx`)
- **Título (H1) — Mantido (forte e memorável):**
  > Onde o aprendizado e a **ludicidade** caminham juntos!
- **Subtítulo Atual:**
  > Na Escola Borboletinha Encantada e no Colégio Estrutura, oferecemos um ensino completo para formar hoje o amanhã: número reduzido de crianças por turma, robótica, inglês, hortinha, aulas extras de capoeira e balé, e educação socioemocional em ambiente acolhedor.
- **Subtítulo Otimizado (mais escaneável e focado na dor dos pais):**
  > Na **Escola Borboletinha Encantada** e no **Colégio Estrutura**, seu filho aprende com afeto, autonomia e segurança: **turmas reduzidas**, robótica, inglês, hortinha pedagógica e educação socioemocional em um ambiente que acolhe como casa.
- **CTA Primário:** `Agendar Visita 2027` → `Agendar Visita Gratuita 2027` (reduz objeção de compromisso logo no primeiro clique).
- **CTA Secundário:** `Conhecer Turmas` → `Ver Turmas e Horários` (mais específico).

### Formulário de Agendamento (`src/components/AgendamentoVisita.jsx`)
- **Título Atual:** `Venha conhecer nossa escola encantada!`
- **Título Otimizado:** `Venha conhecer a escola pessoalmente`
- **Subtítulo Otimizado:** `Agende uma visita sem compromisso com nossa coordenação pedagógica. Conheça o pátio, as salas, a hortinha e tire todas as dúvidas sobre 2027.`
- **Botão de Envio:** `Confirmar e Enviar para o WhatsApp 🦋` → `Agendar Visita pelo WhatsApp` (mais direto e claro).

### Footer (`src/components/Footer.jsx`)
- **Adição necessária:** Link clicável `Política de Privacidade (LGPD)` abrindo o `LgpdModal` já existente no projeto, além de transformar os números de telefone e WhatsApp em links clicáveis (`tel:` e `https://wa.me/5532988044966`).

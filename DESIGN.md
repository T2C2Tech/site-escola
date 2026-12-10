# DESIGN.md — Escola Borboletinha Encantada & Colégio Estrutura

## 1. Estado Atual do Design System

### Paleta de Cores (Tokens Atuais)
- **Primary (Vermelho Afetivo):** `#E63946` | Dark: `#b7102a` | Light: `#ffdad8`
- **Secondary (Azul Céu / Confiança):** `#2B90D9` | Dark: `#1E5A87` / `#00456e` | Light: `#edf4ff`
- **Tertiary (Amarelo Solar / CTA):** `#F6C343` | Dark: `#755700` | Light: `#fff8ea`
- **Emerald (Verde Natureza / WhatsApp):** `#2E9A68` | Dark: `#1c6342` | Light: `#EAF6EE`
- **Superfícies:** `#FAFCFE` (base), `#FFFFFF` (cards), `#edf4ff` (sky), `#fff9f0` (creme), `#203243` (graphite escuro)
- **Tipografia / Tinta:** `#2C3E50` (principal), `#4A5568` / `#5b403f` (corpo), `#6C7A89` (secundário)

### Tipografia
- **Display / Títulos:** `Quicksand` (500–800, `font-black`)
- **Corpo / Leitura:** `Nunito Sans` (300–800)

### Padrões Visuais
- **Bordas:** Arredondadas orgânicas (`rounded-2xl`, `rounded-3xl`, `rounded-[2.5rem]`, `rounded-full` para CTAs).
- **Transições:** Ondas SVG (`WaveTransition`) alternando fundos claros, azulados, cremes e grafite escuro.
- **Textura:** `.surface-grain` sutil e `.bg-soft-grid` / `.bg-dark-dots`.

---

## 2. Problemas Identificados na Auditoria Visual & Acessibilidade (WCAG AA)

| Componente | Problema Atual | Contraste Atual | Correção Proposta (WCAG AA ≥ 4.5:1) |
| :--- | :--- | :--- | :--- |
| `Header` & `Hero` (mini-cards) | `#6C7A89` sobre `#FFFFFF` | 4.39:1 (reprovado) | Escurecer para `#4F5D6B` (~6.6:1) |
| `Hero` (badge `Vagas Limitadas`) | `#FFFFFF` sobre `#E63946` (texto pequeno 12px) | 4.16:1 (reprovado) | Usar `#C81E2B` (~5.6:1) no fundo do badge |
| `Hero` (subtítulo do card) | `#2B90D9` sobre `#FFFFFF` (11px) | 3.44:1 (reprovado) | Usar `#1E5A87` (~7.2:1) |
| `Footer` (texto WhatsApp) | `#2E9A68` sobre `#203243` | 3.71:1 (reprovado) | Clarear para `#6EE7B7` (~9.8:1) no fundo escuro |
| `FloatingWhatsApp` (Mobile/Tablet) | Balão de tooltip sobrepõe o CTA principal no Hero em `375px` e o card Socioemocional em `768px` | Obstrução de UI | Ocultar o balão por padrão em mobile/tablet (`hidden lg:flex`), mantendo apenas o botão circular compacto |
| `Hero` (CTAs Mobile) | Botões em linha desalinhados em telas muito estreitas | Ergonomia mobile | Tornar botões `w-full sm:w-auto justify-center` no mobile |

---

## 3. Melhorias de Consistência & Polimento
- Padronizar a cor de texto auxiliar para `#4F5D6B` (substituindo `#6C7A89` em textos pequenos sobre branco).
- Garantir `role="img"` em agrupamentos visuais de estrelas com `aria-label`.
- Conectar o link de **Política de Privacidade (LGPD)** no `Footer.jsx` (já preparado no `App.jsx` via `onOpenLgpd`).

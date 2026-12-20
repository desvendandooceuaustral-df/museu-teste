# Revisão de responsividade — 20/12/2026

Teste visual no Chromium (Playwright) com emulação de celular (viewport, toque e `viewport` meta) nas larguras **320, 375, 390, 430, 768 px e desktop (1366 px)**, em todas as 12 páginas do site. Capturas de amostra em `docs/testes-visuais/`.

| Requisito | Resultado |
|---|---|
| Compatibilidade Android e iOS | Layout testado por emulação. Ajustes: `safe-area` (notch), fonte de 16 px nos campos (evita zoom automático do iOS), `-webkit-` em `backdrop-filter` e `mask-image`, `dvh`, alvos de toque de 44 px. **Não foi testado em aparelhos reais nem no Safari/WebKit.** |
| Telas pequenas, médias e grandes | Nenhum transbordamento horizontal em 12 páginas × 6 larguras (largura da página = largura da tela). |
| Cabeçalho sem sobreposição | A marca passou a encolher/quebrar linha e os botões não são empurrados; conferido de 320 a 1366 px. |
| Textos legíveis sem zoom | Textos menores subiram para 12–14 px (rótulos) e 15 px (corpo); campos com 16 px. |
| Títulos adaptáveis | `clamp()` e `text-wrap: balance`; títulos longos não estouram em 320 px. |
| Cartões em uma coluna no celular | Atividades, valores, fatos, parcerias, equipe, contato, fontes e calendário ficam em coluna única até 520–760 px. |
| Tabelas com rolagem própria | Tabela de feriados dentro de `.table-scroll` (`role="region"`, foco por teclado); a página não alarga. |

Calendário: navegação por mês, destaque do dia, geração de `.ics` (conferido o conteúdo, inclusive período de 04 a 10/10 com `DTEND` exclusivo) e link do Google Agenda funcionando no Chromium. O ramo do iPhone (abre o arquivo por `data:text/calendar`) executa, mas só dá para confirmar o comportamento em um iPhone real.

Galeria: movimento medido (o `transform` muda com o tempo), botão de pausa/retomada funciona, e com “reduzir movimento” ativo o fundo fica estático e o botão some.

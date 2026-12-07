# Learnings — figma-wireframes

## O que funcionou

- **Hero primeiro, depois lotes**: todos os achados de animação (shimmer invisível, dock sem magnificação, dots fantasma) apareceram nas 2 páginas do hero e foram consertados antes de infectar 18 páginas. O gate do hero-first pagou-se sozinho.
- **CHOICES.md como paleta vinculante**: zerou a ambiguidade entre dono e executor. Todo achado de desvio (F4, F5) foi resolvido citando o arquivo, não memória.
- **Capturas das demos reais** no comparativo: decisões rápidas e fundamentadas (o dono rejeitou G2 por não conseguir julgar em screenshot — sinal honesto).
- **Fonte oficial primeiro**: ler o registry do Kokonut antes de re-discutir comportamento encerrou o ciclo de achados do Dot Field em uma iteração.

## O que surpreendeu

- `history.replaceState` lança SecurityError em file:// (origin opaco) — nenhuma checagem estrutural pega isso; só teste de comportamento no navegador pegaria. Na produção (https) funciona sem o try/catch.
- O DotField do Kokonut é uma membrana de molas (física de verdade), não um brilho por proximidade — a intuição de "acender pontos próximos" era outro componente.
- O gate não cobre comportamento visual (só mecanismo/código) — a validação do dono no navegador foi a rede que pegou F1-F8. Os dois sistemas se completam.

## Para as próximas unidades

- Replicar o loop "fonte da demo oficial → port do comportamento" no hi-fi.
- Modais/ia-cv seguem neutros até a Fase 2; tema (tweakcn) valida antes do hi-fi.
- PDFs de CV reais e llms.txt são entregue da Fase 3 (launch) — os placeholders comentados apontam o caminho.

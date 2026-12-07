# Record — Task 4: Conserto das animações do hero (fix)

- unit: figma-wireframes
- task: 4
- fix_for: owner-finding-1 — "as animacoes nao estao funcionando mas ainda sim ok até agr" (validação do dono, 2026-12-06; aceito no chat)
- commit: 5ec2f319fde9928a0960fad2b2cba42e42a3e76a
- commit_message: fix(figma-wireframes): hero animation visibility and dock magnification
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task4` → exit 1 — as 4 asserções de mecanismo falharam no HEAD 5fe7d61 (sweep branco sobre botão claro; dock sem scale; alpha do canvas abaixo do piso 0.12; toggle sem decode/reload-only).

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 4` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 11`, `red records: 1 of 1 expected (task 4)` (rodada de 2026-12-06T18:15:08.479Z).
- Suíte: `--task4` 4/4, `--task1` 3/3, `--task2` 4/4 — todas exit 0.

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `5ec2f319... fix(figma-wireframes): hero animation visibility and dock magnification` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 3 (um commit por tarefa concluída: 1, 2 e o fix 4; tarefa 3 pendente).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 3`; mensagem do fix no índice 2 de `commit_messages`.

## Conserto entregue (nos dois hero pages)

- Shimmer: sweep `rgba(24, 24, 27, 0.14)` — banda cinza-escura translúcida sobre o botão claro.
- Dock: magnificação estilo macOS em JS comum (scale 1.35 sob o cursor, decaimento 1.15 → 1.0 nos vizinhos, reset no mouseleave) + `.dock-btn:hover { transform: scale(1.35) }` no mobile; rótulos `title` mantidos via applyContent().
- Dot Field: alpha 0.12–0.40, raio 1.8px, oscilação `t += 0.022` — perceptível e ainda sutil.
- Toggle PT|EN: troca o idioma no lugar (`applyContent()` + `decode()` no título) e atualiza a URL via `history.replaceState` — sem reload.

# Record — Task 11: Comentário do bento mobile documenta o B5C desktop-only (fix F5)

- unit: figma-wireframes
- task: 11
- fix_for: F5 (review.md — accepted)
- commit: 37423f7990fb59a1e3265eadff532613dd587f44
- commit_message: fix(figma-wireframes): bento mobile head comment documents desktop-only tilt
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task11` → exit 1, `# fail 1`:

```
not ok 1 - task11: bento.mobile.html head comment documents the highlight-card B5C tilt as desktop-only and promises no mobile tilt
  # o comentário de cabeçalho menciona B5C/tilt sem qualificação — lê-se como tilt prometido no mobile
```

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 11` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 28`, `red records: 1 of 1 expected (task 11)` (rodada de 2026-12-07T17:09:41.589Z).
- Suíte completa: 28/28, exit 0 (--task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `37423f79... fix(figma-wireframes): bento mobile head comment documents desktop-only tilt` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 11.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 11`.

## Conserto entregue

- `bento.mobile.html`: comentário do head reescrito — "B3A Animated Beam no destaque + B4A Collapsible. B5C tilt apenas no desktop (touch não tem hover) — o card destaque fica com o glow estático aqui; o tilt vive no bento.desktop.html."

# Record — Task 10: Asserção de breakpoints apertada (fix F7)

- unit: design-tokens-handoff
- task: 10
- fix_for: F7 (findings.md — accepted)
- commit: 6d815c18274f09f0e12940260d4d4110684f82de
- commit_message: fix(design-tokens-handoff): tighten responsive grid collapse assertion
- base (desta unidade): d88884625b221245d9267007a68d5fd62474f81b

## RED (demonstração do buraco — a fix é de guarda de teste)

Fixture sintético em temp (cópia do bento.desktop.html com `grid-cols-6` fixa, sem colapso; nunca entrou no commit):

1. **Buraco provado**: asserção antiga (contador `md:/lg:` ≥2) sobre o fixture quebrado → `# pass 4`, exit 0 — passava numa grade que nunca colapsa.
2. **RED da nova asserção** sobre o mesmo fixture → exit 1: `"grid-cols-6" sem o par de colapso grid-cols-1 md:grid-cols-6 no mesmo class`.

## Gate

- Re-verificação do orquestrador: `gate --unit design-tokens-handoff --task 10` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 60`, `red records: 1 of 1 expected (task 10)` (rodada de 2026-12-07T23:01:11.516Z).
- Suíte completa: 60/60, exit 0 (--tokens 4, --task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2, --task14 2, --hero-hifi 4, --spread 3, --responsive 4, --modal-toggle 2, --aa-contrast 3, --progress-token 2, --svg-stroke 2, --i18n-aria-toggle 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `6d815c18... fix(design-tokens-handoff): tighten responsive grid collapse assertion` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 13.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 10` da unidade design-tokens-handoff.

## Conserto entregue (check.mjs)

- Nova lógica em `collectGridPairProblems(pageName, html)`: todo `grid-cols-N` (N≥2) sem prefixo exige o par de colapso (`grid-cols-1` + `md:grid-cols-N`) no mesmo atributo class — senão falha nomeando página e classe.
- O contador `md:/lg:` antigo foi mantido (não enfraquecido); nenhum outro modo alterado.

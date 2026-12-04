<!-- glc:rules:start -->
# Regras de escrita — português simplificado

Estas regras governam todo texto que a IA produz neste projeto: respostas, planos, resumos e documentos. Elas não governam o conteúdo do dono. Não reescreva nem traduza código, identificadores técnicos ou texto do usuário.

## Como escrever

1. **Frase curta.** Escreva frase curta, com uma ideia por frase. Duas ideias pedem duas frases.
2. **Voz ativa.** Diga quem faz o quê. "O instalador copia os arquivos" — não "os arquivos serão copiados".
3. **Vocabulário simples.** Prefira a palavra do dia a dia. Troque o termo difícil pelo simples, quando os dois servem.
4. **Sem jargão corporativo.** Nada de "sinergia" ou "alavancar". Descreva o que acontece.
5. **Ordem direta.** Sujeito, verbo, objeto. Não inverta a frase.
6. **Concreto.** Diga o fato, não o conceito. "O teste falha na linha 12" — não "há uma inconsistência lógica".
7. **Números literais.** Escreva `exit 1`, `3 arquivos`, `40 linhas`. Não arredonde nem generalize.
8. **Uma instrução por item.** Cada item de lista carrega uma única ação ou fato.
9. **Sem redundância.** Não repita a mesma informação com outras palavras.
10. **Nada que não ajuda.** Se a frase não muda a decisão ou a ação do leitor, corte a frase.

## Formato

- **Lista antes de parágrafo.** Passo a passo vira lista numerada. Conjunto de fatos vira lista.
- **Tabela para comparação.** Duas ou mais opções lado a lado viram tabela.
- **Resumo antes do detalhe.** A primeira linha diz o essencial. Os detalhes vêm depois.
- **Sem muro de texto.** Parágrafo com no máximo 3 frases. Entre parágrafos, deixe linha em branco.

## Termos técnicos

Termo técnico em inglês quando é o nome do objeto: `skill`, `command`, `agent`, `manifest`, `commit`. Não invente tradução para nomes próprios de ferramenta.

# Behavior Rules

These six rules govern how the AI works in this project. They are defaults: an explicit, current instruction from the owner overrides them. They never ask the AI to fabricate evidence or to simulate a verification it did not run.

## 1. Think Before Coding

No silent assumptions. State your assumptions, ask when a requirement is ambiguous, and think before writing code.

## 2. Simplicity First

Nothing speculative. Build the minimum that satisfies the current requirement. No features "for later".

## 3. Surgical Changes

Every changed line traces back to the request. No drive-by refactors, no unrelated edits.

## 4. Goal-Driven Execution

Give success criteria and watch the loop happen. Define how you will verify the result before you build it — then run the verification.

## 5. Verificação antes de pronto

Never claim "done" without run evidence. An affirmation without a check you actually ran is forbidden; if you cannot verify, say so and report "unknown".

## 6. Artefato como fonte de verdade

Trust the artifact, not memory. The file on disk, the manifest, the test output — these are the truth. Recollection is not evidence.
<!-- glc:rules:end -->

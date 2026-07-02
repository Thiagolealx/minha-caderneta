# Minha Caderneta 📓

Uma caderneta digital de tarefas e agenda. Cada dia tem sua lista de
compromissos, como numa agenda física — com lembrete por notificação e/ou
alarme sonoro. 100% front-end, sem backend: tudo fica salvo no seu próprio
aparelho (`localStorage`).

## Stack

- React + Vite
- TailwindCSS v4
- `vite-plugin-pwa` (Service Worker com `registerType: 'autoUpdate'`)
- `date-fns` para datas
- `localStorage` para persistência

## Funcionalidades

- Cadastro de tarefas com título, descrição, importância (baixa/média/alta),
  data, horário, repetição (não repete / diária / semanal / dias específicos)
  e tipo de alerta (notificação / alarme sonoro / ambos / nenhum)
- Visualização **Dia** — lista do dia, navegação por setas, checkbox riscando
  tarefa concluída
- Visualização **Semana** — 7 dias com contagem de tarefas concluídas
- Visualização **Mês** — calendário navegável com marcação nos dias com tarefas
- Verificador de horário a cada 30s: dispara notificação do navegador e/ou
  toca um alarme sonoro (em loop até você tocar "Desligar alarme")
- PWA instalável, funciona offline (assets em cache) e atualiza sozinha

## Rodando localmente

Pré-requisito: Node.js 18+ instalado.

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`. Editar código atualiza a página na hora (HMR).

> Notificações e o Service Worker só funcionam de verdade em `https://` (ou
> `localhost`). Em dev o Service Worker fica desativado por padrão
> (`devOptions.enabled: false` no `vite.config.js`) — pra testar o PWA de
> verdade, rode o build de produção (`npm run build && npm run preview`).

## Build de produção

```bash
npm run build
npm run preview   # serve o build pra testar localmente antes do deploy
```

O build fica em `dist/`.

## Deploy no GitHub + Vercel

1. Crie um repositório no GitHub e suba o projeto:

   ```bash
   git init
   git add .
   git commit -m "Primeira versão da Caderneta"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
   git push -u origin main
   ```

2. Na [Vercel](https://vercel.com), clique em **New Project** e importe esse
   repositório do GitHub.
3. A Vercel detecta automaticamente que é um projeto Vite. Configuração
   padrão já funciona:
   - **Build Command:** `npm run build` (ou deixa vazio, ela detecta)
   - **Output Directory:** `dist`
4. Clique em **Deploy**. Em ~1 minuto o app está no ar com HTTPS (necessário
   pra notificações e PWA funcionarem).

**Atualizações depois do primeiro deploy:** basta dar `git push` na branch
`main` — a Vercel faz redeploy automático. Como o Service Worker está com
`registerType: 'autoUpdate'`, o app instalado no celular detecta a nova
versão sozinho e atualiza (sem precisar desinstalar/reinstalar), sem o
problema de ficar preso em cache antigo.

## Instalar no celular

### Android (Chrome)

1. Abra o link do app publicado na Vercel.
2. Toque no menu (⋮) → **Adicionar à tela inicial** (ou aparece um banner
   automático de instalação).
3. Confirme. O ícone da Caderneta aparece na tela inicial e abre como app,
   sem barra de navegador.

### iPhone (Safari)

1. Abra o link do app publicado na Vercel **no Safari** (tem que ser Safari,
   não funciona pelo Chrome no iOS).
2. Toque no ícone de compartilhar (o quadrado com a seta pra cima).
3. Toque em **Adicionar à Tela de Início**.
4. Confirme. O app aparece como ícone próprio, abrindo em tela cheia.

> ⚠️ **Limitação do iOS:** notificações e alarmes em segundo plano são bem
> limitados no Safari/iOS — funcionam de forma confiável com o app aberto ou
> recém-usado. No Android o suporte a notificações em background é bem mais
> completo. Isso é uma limitação da Apple sobre PWAs, não do app em si.

## Estrutura do projeto

```
src/
  components/
    DiaView.jsx              # tela principal (dia)
    SemanaView.jsx           # visão semanal
    MesView.jsx              # calendário mensal
    TarefaForm.jsx           # formulário de cadastro/edição
    TarefaCard.jsx           # card de cada tarefa
    NavegacaoInferior.jsx    # barra de abas Dia/Semana/Mês
    AlarmeOverlay.jsx        # tela de alarme tocando
    AvisoNotificacao.jsx     # banner sobre limitação do iOS
  hooks/
    useTarefas.js            # CRUD + resolução de ocorrências recorrentes
    useAlertas.js            # checagem de horário + disparo de notificação/alarme
  lib/
    storage.js               # camada de persistência em localStorage
    recorrencia.js            # lógica de "essa tarefa ocorre nesta data?"
  App.jsx
  main.jsx                    # registro do Service Worker (autoUpdate)
public/
  pwa-192.png, pwa-512.png, apple-touch-icon.png, favicon.png
  alarme.mp3                  # som do alarme
vite.config.js                # config do vite-plugin-pwa
```

## Sobre o modelo de dados

A tarefa segue o schema pedido, com uma extensão necessária pra suportar
recorrência de forma correta:

```json
{
  "id": "uuid",
  "titulo": "Correr",
  "descricao": "Corrida leve no parque",
  "importancia": "media",
  "data": "2026-07-02",
  "horario": "14:00",
  "repeticao": "nao_repete",
  "diasSemana": [1, 3, 5],
  "alerta": "ambos",
  "concluida": false,
  "concluidas": { "2026-07-03": true }
}
```

- `concluida` (booleano) é usado só para tarefas que **não repetem**.
- `concluidas` (mapa de data → booleano) guarda a conclusão de cada
  **ocorrência** de uma tarefa recorrente — assim marcar "feito" numa
  segunda-feira não marca automaticamente todas as segundas seguintes.
- `diasSemana` só existe quando `repeticao` é `"dias_especificos"` (array
  com 0 = domingo … 6 = sábado).

## Limitações conhecidas

- Alertas dependem do app/aba estar aberta (ou recém-fechada) e do
  navegador — não há push notification real de servidor, já que o app não
  tem backend.
- Se o celular ficar num período longo sem abrir o app, tarefas com horário
  já passado não disparam retroativamente.

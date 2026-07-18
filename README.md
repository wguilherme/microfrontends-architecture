# Microfrontends Architecture — Angular + Native Federation

Implementação de referência (2026) de uma plataforma de microfrontends: um
**HUB (shell)** que compõe, em **runtime**, aplicações Angular construídas e
deployáveis de forma independente.

Tudo vive neste repositório por conveniência, mas cada pasta em `apps/` é um
**workspace Angular totalmente independente** (`package.json`, `angular.json` e
build próprios), simulando um cenário multi-repo real.

---

## Stack & Tecnologias

| Camada | Tecnologia | Papel |
| --- | --- | --- |
| Framework | **Angular 22** | Standalone components, signals, zoneless change detection |
| Composição MFE | **`@angular-architects/native-federation` 22** | Sucessor do webpack Module Federation para Angular: esbuild + **import maps** nativos do browser. Carrega remotes em runtime |
| Build | **esbuild** (`@angular/build`) | Builder padrão do Angular; a federation embrulha o target `application` |
| UI | **Angular Material (M3)** | Design system; tema único compartilhado via `@mfe/shared` |
| Monorepo | **npm workspaces** | Um workspace Angular independente por app; hoisting deduplica deps |
| Lib compartilhada | **`@mfe/shared`** (TypeScript puro + tokens Angular) | Contratos entre MFEs: event bus, contexto de usuário, tema |
| Dev runner | **concurrently** | `npm run dev` sobe shell + remotes de uma vez |
| Runtime | **Node 24** (`.tool-versions` / asdf) | Exigido pelo Angular CLI 22 |

### Por que Native Federation (e não Module Federation/webpack)?

- Angular abandonou webpack como builder padrão; Module Federation clássico é
  legado nesse ecossistema.
- Native Federation reproduz o mesmo modelo mental (host/remote, `exposes`,
  `shared`) sobre **padrões web**: ES modules + import maps — sem lock-in de
  bundler.
- API compatível com a do plugin de Module Federation (migração natural do
  conhecimento existente).

---

## Arquitetura

### Visão geral

```mermaid
flowchart LR
    subgraph Browser
        Shell["Shell (HUB)\nlocalhost:4300\nsidebar global + toolbar"]
        Dash["mfe-dashboard\nlocalhost:4201\nsidebar própria + rotas"]
        Ord["mfe-orders\nlocalhost:4202\nsidebar própria + rotas"]
    end

    Shared["@mfe/shared\nevent bus · user context · tema\n(singleton na federation)"]

    Shell -- "loadRemoteModule('./routes')\nem runtime, via manifest" --> Dash
    Shell -- "loadRemoteModule('./routes')\nem runtime, via manifest" --> Ord
    Shell --- Shared
    Dash --- Shared
    Ord --- Shared
```

### Estrutura do repositório

```
├── apps/
│   ├── shell/           # HUB — dynamic host (porta 4300)
│   │   ├── federation.config.mjs           # host, shareAll singleton
│   │   ├── public/federation.manifest.json # mapa remote → URL (runtime)
│   │   └── src/app/
│   │       ├── core/remote-registry.ts     # fonte única dos MFEs hospedados
│   │       ├── core/notifications.ts       # consome o event bus
│   │       ├── layout/                     # toolbar + sidenav GLOBAL
│   │       └── pages/remote-unavailable/   # fallback p/ remote fora do ar
│   ├── mfe-dashboard/   # remote (porta 4201)
│   │   ├── federation.config.mjs           # exposes: './routes'
│   │   └── src/app/
│   │       ├── dashboard.routes.ts         # árvore de rotas exposta ao shell
│   │       └── layout/                     # sidebar INTERNA do app
│   └── mfe-orders/      # remote (porta 4202) — mesma anatomia
└── packages/
    └── shared/          # @mfe/shared — kernel compartilhado (contratos, não features)
        └── src/
            ├── event-bus/    # bus tipado cross-MFE
            ├── context/      # USER_CONTEXT + THEME_CONTEXT (tokens + signals)
            └── theme/        # tema Material 3 único (light/dark, shape flat)
```

### Fluxo de boot e composição

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Shell (4300)
    participant D as Remote (4201/4202)

    B->>S: GET /
    S-->>B: index.html + main.js
    Note over B: initFederation('federation.manifest.json')
    B->>S: GET federation.manifest.json
    B->>D: GET remoteEntry.json (metadados + deps compartilhadas)
    Note over B: import map montado → bootstrap Angular do shell
    B->>B: usuário navega p/ /dashboard
    Note over B: loadChildren → loadRemoteModule('./routes')
    B->>D: GET chunk do módulo exposto (ES module)
    Note over B: rotas do remote montadas no router do shell<br/>deps singleton resolvidas pelo import map
```

Pontos-chave:

1. **Federation antes do Angular** ([apps/shell/src/main.ts](apps/shell/src/main.ts)):
   `initFederation()` lê o manifest, monta o import map e só então importa
   `bootstrap.ts`.
2. **Manifest em runtime** ([federation.manifest.json](apps/shell/public/federation.manifest.json)):
   URL de cada remote trocável por ambiente (dev/staging/prod) **sem rebuild do
   shell**.
3. **Deps singleton**: `shareAll({ singleton: true, strictVersion: true,
   requiredVersion: 'auto' })` em todo `federation.config.mjs` → uma única
   cópia de Angular, Material e `@mfe/shared` em runtime.

---

## Patterns aplicados

### 1. Runtime composition (dynamic host)

Shell não conhece remotes em build time — descobre tudo pelo manifest. Deploy
de um remote novo = publicar estático + atualizar manifest.

### 2. Remotes expõem rotas, não componentes

Cada remote expõe `./routes` (árvore de rotas completa) e o shell monta com
`loadChildren` ([app.routes.ts](apps/shell/src/app/app.routes.ts)). O remote
mantém controle total do próprio roteamento interno — pattern recomendado para
MFE Angular (componente solto acopla o host aos detalhes internos do remote).

### 3. Registry-driven hub

[remote-registry.ts](apps/shell/src/app/core/remote-registry.ts) é a fonte
única de verdade dos apps hospedados. Sidebar e rotas derivam dele. Adicionar
um MFE = 1 entrada no registry + 1 no manifest.

### 4. Navegação em dois níveis

Shell é dono da sidebar **global** (troca de app). Cada remote embarca a
própria sidebar **interna** no layout exposto
([dashboard-layout.ts](apps/mfe-dashboard/src/app/layout/dashboard-layout.ts)).
Remote nunca assume que é dono do viewport — idêntico dentro do hub ou
standalone.

### 5. Comunicação cross-MFE desacoplada

MFEs **nunca se importam entre si**. Tudo passa por contratos em
[packages/shared](packages/shared):

- **Event bus tipado** ([event-bus.ts](packages/shared/src/event-bus/event-bus.ts)):
  `mfe-orders` emite `mfe:order-created` → shell mostra notificação no toolbar
  e `mfe-dashboard` incrementa contador ao vivo. Nenhum sabe que o outro
  existe. Backing em `EventTarget` no `window` → singleton verdadeiro mesmo se
  a federation resolver duas cópias do pacote.
- **Contexto de usuário** ([user-context.ts](packages/shared/src/context/user-context.ts)):
  `InjectionToken` com contrato baseado em signals. Como singleton da
  federation, shell e remotes resolvem a **mesma instância**; standalone, cada
  app tem a sua.

### 6. Resiliência / graceful degradation

Remote fora do ar → rota cai num fallback dentro do shell
([remote-unavailable.ts](apps/shell/src/app/pages/remote-unavailable/remote-unavailable.ts)).
Um MFE quebrado jamais derruba a plataforma.

### 7. Design system compartilhado (com dark mode)

Um único tema Material 3 em [packages/shared/src/theme](packages/shared/src/theme),
consumido por todos os apps → consistência visual entre frontends deployados
independentemente. O shape system é customizado (cantos menos arredondados que
o padrão M3) e os tokens usam `light-dark()`.

O toggle de tema é o [`THEME_CONTEXT`](packages/shared/src/context/theme-context.ts):
singleton da federation com persistência em localStorage — alternar no toolbar
do shell re-estiliza todos os remotes carregados na hora; standalone, cada app
tem o próprio toggle na barra.

### 8. Simulação multi-repo honesta

Cada app builda e roda sozinho (`npm run start -w apps/mfe-dashboard`), tem
manifest de deps próprio e um modo standalone com chrome mínimo — o mesmo
código roda dentro e fora do hub.

---

## Como rodar

```bash
npm install
npm run dev        # builda @mfe/shared e sobe os 3 servers
```

| URL | O quê |
| --- | --- |
| <http://localhost:4300> | **HUB** — sidebar global com os apps |
| <http://localhost:4201> | Dashboard standalone |
| <http://localhost:4202> | Orders standalone |

`npm run build` gera os builds de produção (lib + 3 apps).

### Roteiro de teste dos patterns

1. **Composição runtime**: no hub, abra Dashboard/Orders com o DevTools →
   Network aberto — repare no `remoteEntry.json` e chunks vindos de 4201/4202.
2. **Event bus**: Orders → *New order* → crie. Sino do toolbar ganha badge e o
   contador em Dashboard → *Overview* incrementa.
3. **Contexto compartilhado**: Overview mostra o usuário provido pelo shell.
4. **Resiliência**: derrube um remote
   (`kill $(lsof -tnP -iTCP:4202 -sTCP:LISTEN)`) e navegue até ele no hub.

---

## Evoluindo a plataforma

### Adicionar um novo microfrontend

1. Scaffold em `apps/` (`ng new`, depois
   `ng add @angular-architects/native-federation --type remote --port 420x`).
2. Expor `./routes` no `federation.config.mjs`.
3. 1 entrada em `apps/shell/public/federation.manifest.json`.
4. 1 entrada em `apps/shell/src/app/core/remote-registry.ts`.

### Extrair um app para repositório próprio (multi-repo real)

1. Mover `apps/mfe-x` para o repo dele; trocar o link de workspace do
   `@mfe/shared` por um pacote publicado (registry npm) — a lib é um pacote de
   **contratos**, versionável de forma independente.
2. Deployar o `dist/` em qualquer host estático — o `remoteEntry.json` é o
   contrato público.
3. Apontar o `federation.manifest.json` do shell (por ambiente) para a URL
   deployada. Sem rebuild do shell.

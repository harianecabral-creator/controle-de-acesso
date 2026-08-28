# Guia: MongoDB local para o SCAA (backend Nest + frontend Next)

Este arquivo é independente dos repositórios git (nenhuma das pastas `CA` é um
repo). Para levar este setup para uma máquina nova, copie a pasta `CA` inteira
(ou pelo menos este arquivo + `start-mongo.ps1`) e siga a seção 2 a partir de
"Máquina nova, do zero".

Resumo da stack local:

| Serviço  | Porta | Onde                     | Comando            |
|----------|-------|--------------------------|---------------------|
| MongoDB  | 27017 | `%LOCALAPPDATA%\scaa-mongodata` | `start-mongo.ps1`  |
| Backend  | 4000  | `scaa-backend-nest`      | `npm run start`     |
| Frontend | 3000  | `scaa-frontend-next`     | `npm run dev`       |

O frontend chama `/api/auth/login` (rota interna do Next, em
`scaa-frontend-next/src/app/api/auth/login/route.ts`), que por sua vez chama
`BACKEND_URL/login` (o Nest, definido em `.env.local` do frontend). O Nest
lê usuários via Prisma em `DATABASE_URL` (definido no `.env` do backend).
Um 500 na tela quase sempre significa que um desses elos está fora do ar —
raramente é bug de código.

---

## 1. Diagnóstico rápido (30 segundos)

Rode isto num PowerShell antes de qualquer coisa:

```powershell
27017,4000,3000 | ForEach-Object {
  $ok = (Test-NetConnection -ComputerName localhost -Port $_ -WarningAction SilentlyContinue).TcpTestSucceeded
  "porta $_ : $ok"
}
```

- **27017 = False** → MongoDB não está rodando. Vá para a seção 2.
- **4000 = False** → backend não está rodando (ou caiu ao tentar conectar no
  Mongo). Veja a seção 4.
- **3000 = False** → frontend não está rodando. Veja a seção 4.
- Todas **True** mas login ainda dá 500 → veja a seção 6 (`.env` errado é a
  causa mais comum depois de "Mongo fora do ar").

Se `mongod` já está rodando mas você não tem certeza de qual processo é:

```powershell
Get-Process mongod -ErrorAction SilentlyContinue | Select-Object Id, StartTime
```

---

## 2. Subindo o MongoDB

O Prisma exige que o Mongo rode como **replica set de 1 nó** mesmo em uso
local (é assim que ele consegue fazer transactions). O script `start-mongo.ps1`
já cuida disso.

### 2.1 Máquina atual (script já pronto)

```powershell
powershell -ExecutionPolicy Bypass -File "C:\Users\haria\OneDrive\Documentos\CA\CA\start-mongo.ps1"
```

O que ele faz: sobe o `mongod` portátil apontando para
`%LOCALAPPDATA%\scaa-mongodata`, espera 3s, e via `mongosh` faz
`rs.initiate()` (ou confirma que o replica set já existe). No final imprime
`MongoDB pronto em mongodb://127.0.0.1:27017/scaa`.

Leva uns 10-40s numa base de dados real (checkpoint do WiredTiger, limpeza de
sessões TTL) — não é travamento, é normal demorar mais que os ~3s do sleep
do script antes do `mongosh` conseguir conectar de primeira.

Binários portáteis usados (já baixados nesta máquina):
- `%LOCALAPPDATA%\mongodb-portable\mongodb-win32-x86_64-windows-8.3.8\bin\mongod.exe`
- `%LOCALAPPDATA%\mongodb-portable\mongosh-2.8.3-win32-x64\bin\mongosh.exe`

Dados em: `%LOCALAPPDATA%\scaa-mongodata` (**fora do OneDrive** — veja o
porquê na seção 3).

### 2.2 Máquina nova, do zero (sem precisar de admin)

Nenhum destes passos precisa de privilégio de administrador — tudo roda em
`%LOCALAPPDATA%`, que é sempre gravável pelo usuário atual.

**Passo 0 — liberar execução de scripts** (só precisa 1x por usuário; sem
isso até o `npm.ps1` é bloqueado):

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
```

**Passo 1 — baixar e extrair o MongoDB portátil (ZIP, não o instalador MSI)**
e o `mongosh`:

```powershell
$base = "$env:LOCALAPPDATA\mongodb-portable"
New-Item -ItemType Directory -Force -Path $base | Out-Null

Invoke-WebRequest -Uri "https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-8.3.8.zip" `
  -OutFile "$base\mongodb.zip"
Expand-Archive -Path "$base\mongodb.zip" -DestinationPath $base -Force

Invoke-WebRequest -Uri "https://downloads.mongodb.com/compass/mongosh-2.8.3-win32-x64.zip" `
  -OutFile "$base\mongosh.zip"
Expand-Archive -Path "$base\mongosh.zip" -DestinationPath $base -Force
```

Isso baixa ~980 MB no total (mongod ~920 MB + mongosh ~60 MB). Se quiser a
versão mais nova em vez de travar em `8.3.8`, veja a lista de versões em
https://www.mongodb.com/try/download/community e troque o número no nome do
zip — mas leia a seção 3 antes de pular para uma versão maior que a que
gerou seus dados.

**Passo 2 — copiar a pasta de dados** (`%LOCALAPPDATA%\scaa-mongodata`) da
máquina antiga para a nova, por HD externo/rede/etc — **nunca via
OneDrive/Dropbox/Google Drive enquanto o mongod roda** (seção 3 explica por
quê). Se for um ambiente novo sem dados prévios, não faça nada: o
`start-mongo.ps1` cria a pasta vazia sozinho e o Prisma popula o schema no
primeiro uso.

**Passo 3 — copiar `start-mongo.ps1`** (junto com este guia) para a pasta
`CA` da máquina nova, e rodar como na seção 2.1.

**Passo 4 — instalar dependências e configurar `.env`** — veja seção 4.

---

## 3. A armadilha: "Wrong mongod version" / dados de uma versão mais nova

### O sintoma

Ao iniciar o `mongod`, ele recusa a abrir a pasta de dados e morre logo no
início (exit code 100), com uma mensagem do tipo "Wrong mongod version" ou
equivalente reclamando que os arquivos foram criados por uma versão mais
nova do MongoDB do que o binário que você está tentando rodar.

### Por que acontece

O MongoDB (via WiredTiger) grava metadados de versão nos próprios arquivos
de dados. Ele sabe abrir dados de uma versão **igual ou mais antiga** que o
binário atual (upgrade automático), mas **se recusa a abrir dados escritos
por uma versão mais nova** — seria um downgrade silencioso, que pode
corromper o storage engine, então o Mongo prefere travar a arriscar.

Isso pega quem tem MongoDB em mais de uma máquina (como aqui: os dados
originais foram criados numa máquina com MongoDB Server **8.3.7**
instalado via MSI) e depois tenta abrir a mesma pasta de dados com um
binário mais antigo em outra máquina — por exemplo, um portátil baixado há
meses, ou uma versão LTS mais conservadora.

### Como confirmar qual versão gerou os dados

Abra o `mongod.log` mais antigo que você tiver da pasta de dados e procure a
linha `"Build Info"` do primeiro start:

```
grep -i "Build Info" caminho\para\mongod.log
```

O campo `"version"` ali (`8.3.7` neste caso) é a versão mínima que você
precisa para reabrir esses dados sem erro.

### Como resolver

1. Baixe um `mongod` **igual ou mais novo** que essa versão (mesma linha
   `major.minor` é o mais seguro; ex.: qualquer `8.3.x` para dados `8.3.7`).
2. Nunca tente "forçar" com um binário mais antigo — não existe flag de
   bypass seguro para isso.
3. Se não tiver mais acesso à versão antiga exata e só tiver um binário mais
   antigo à mão, a única saída é achar/baixar uma versão igual ou mais nova
   — downgrade de dados do WiredTiger não é suportado (fora de restaurar um
   backup/dump feito com `mongodump` e reimportar com `mongorestore`, o que
   sim funciona entre versões diferentes porque é dado lógico, não os
   arquivos binários do storage engine).

Nesta máquina, isso **não** aconteceu desta vez porque baixamos o `8.3.8`
(mais novo que o `8.3.7` que gerou os dados) — confirmado no log, o mongod
abriu a pasta migrada sem nenhum aviso de versão. É exatamente a regra
acima em ação: mesma linha `8.3`, versão do binário ≥ versão dos dados.

### A armadilha irmã que realmente batemos aqui: `DBPathInUse` via OneDrive

Ao investigar, achamos nos logs antigos (`mongod.log.2026-08-26T18-12-32`)
uma tentativa de start numa **outra máquina** (`DESKTOP-MC2S4RJ`, usuário
`POWER`, pasta `C:\Users\POWER\Desktop\CA\.mongodata`) que falhou com:

```
DBPathInUse: Unable to create/open the lock file:
...\.mongodata\mongod.lock (The process cannot access the file because it
is being used by another process.)
```

Causa raiz: a pasta `.mongodata` (dados reais do WiredTiger) estava dentro
da pasta do projeto sincronizada pelo OneDrive. Sempre que o `mongod` grava
nos arquivos `.wt`, o OneDrive tenta sincronizar/travar esses mesmos
arquivos em paralelo — e quando esse estado (incluindo o `mongod.lock`) é
sincronizado para outra máquina, o novo `mongod` local encontra um lock
"fantasma" e se recusa a subir.

**Correção aplicada nesta máquina:** os binários e principalmente os dados
foram movidos para fora do OneDrive, em `%LOCALAPPDATA%` (que o OneDrive não
sincroniza por padrão). O `start-mongo.ps1` já foi atualizado para usar
esse caminho. Regra geral: **nunca aponte o `--dbpath` do Mongo para dentro
de uma pasta sincronizada por nuvem** (OneDrive, Dropbox, Google Drive) —
só o script e este guia (arquivos de texto pequenos, sem escrita
concorrente) devem ficar lá.

---

## 4. Subindo backend e frontend

Com o Mongo rodando (seção 2):

```powershell
# Backend (Nest) — porta 4000
cd "C:\Users\haria\OneDrive\Documentos\CA\CA\scaa-backend-nest"
npm install   # só na primeira vez / após mudar dependências
npm run start

# Frontend (Next) — porta 3000, noutro terminal
cd "C:\Users\haria\OneDrive\Documentos\CA\CA\scaa-frontend-next"
npm install   # só na primeira vez / após mudar dependências
npm run dev
```

Confira as envs antes de subir:

- `scaa-backend-nest\.env`: `DATABASE_URL="mongodb://127.0.0.1:27017/scaa"`,
  `PORT=4000`.
- `scaa-frontend-next\.env.local`: `BACKEND_URL=http://localhost:4000`.

Teste ponta a ponta sem abrir o navegador:

```powershell
curl -i -X POST http://localhost:3000/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"admin@scaa.local\",\"password\":\"SENHA_REAL_AQUI\"}'
```

- `401` com `{"message":"Credenciais inválidas"}` → toda a cadeia
  (frontend → rota `/api/auth/login` → Nest → Mongo) está funcionando, só a
  senha/e-mail que estão errados.
- `500` → algum elo da cadeia caiu; volte para a seção 1.

Existe hoje 1 usuário na coleção `users`: `admin@scaa.local` (a senha não
fica visível, é hash bcrypt).

---

## 5. Checklist de diagnóstico, na ordem que foi seguida

Esta foi a sequência real usada para achar e resolver o problema nesta
máquina — útil como roteiro se o erro voltar:

1. **Reproduzir o erro** — no navegador, `POST /api/auth/login` retornando
   `500 Internal Server Error` (visto no console do DevTools).
2. **Achar a rota real por trás do fetch relativo** — `fetch('/api/auth/login')`
   no `page.tsx` do login é relativo, então bate na própria porta do Next
   (3000), não direto no backend. A rota de verdade fica em
   `src/app/api/auth/login/route.ts`.
3. **Ler o proxy** — essa rota faz `fetch(`${BACKEND_URL}/login`)` sem
   try/catch; qualquer falha de conexão ou exceção no backend vira 500
   genérico aqui.
4. **Checar se o backend está de pé** — `Test-NetConnection localhost 4000`
   → estava ouvindo, então não era "backend não rodando".
5. **Bater direto no backend** para isolar o proxy do Next: `curl -X POST
   http://localhost:4000/login`. Voltou `500 {"statusCode":500,"message":
   "Internal server error"}` — confirma que o problema é dentro do Nest, não
   no proxy.
6. **Ler o `auth.service.ts`** — o `login()` faz `prisma.user.findUnique`
   antes de qualquer outra coisa. Se o Mongo estiver fora do ar, essa
   chamada lança uma exceção não tratada, que o Nest transforma em 500
   genérico (por isso a mensagem no cliente não dava nenhuma pista).
7. **Checar a `DATABASE_URL`** no `.env` do backend →
   `mongodb://127.0.0.1:27017/scaa`.
8. **Testar a porta 27017** — `Test-NetConnection localhost 27017` → `False`.
   Achou: Mongo não estava rodando.
9. **Procurar instalação existente de Mongo** — sem serviço Windows, sem
   `mongod` no PATH, sem pasta em `Program Files\MongoDB`, sem Docker
   instalado. Ou seja: nunca foi instalado *nesta* máquina.
10. **Procurar pasta de dados/scripts já preparados** — achou-se
    `CA\.mongodata` (dados reais, sincronizados via OneDrive de outra
    máquina) e `start-mongo.ps1` (script pronto, mas apontando para um
    `mongod.exe` instalado via MSI que não existe aqui).
11. **Ler o log antigo dentro de `.mongodata`** — revelou a tentativa
    frustrada de outra máquina (`DBPathInUse`, causada pelo lock
    sincronizado via OneDrive — seção 3).
12. **Decisão**: baixar o MongoDB portátil (não precisa admin, não depende
    do instalador MSI de outra máquina) e mover os dados para fora do
    OneDrive, eliminando a causa do lock.
13. **Baixar + extrair** `mongodb-windows-x86_64-8.3.8.zip` e
    `mongosh-2.8.3-win32-x64.zip` em `%LOCALAPPDATA%\mongodb-portable`.
14. **Migrar os dados**: copiar `.mongodata` (203 MB) para
    `%LOCALAPPDATA%\scaa-mongodata`.
15. **Atualizar `start-mongo.ps1`** para os novos caminhos (binário portátil
    + dados fora do OneDrive).
16. **Rodar o script** — subiu sem erro de versão (8.3.8 lê dados 8.3.7 sem
    problema — mesma linha `8.3`, binário mais novo) e sem `DBPathInUse`
    (lock não está mais num caminho sincronizado).
17. **Confirmar porta 27017** ouvindo e replica set `rs0` saudável
    (`rs.status()` via `mongosh`).
18. **Subir o backend** (`npm run start` em `scaa-backend-nest`) e confirmar
    porta 4000.
19. **Testar ponta a ponta** via `curl` contra
    `http://localhost:3000/api/auth/login` (o proxy do Next, não o backend
    direto) — voltou `401 Credenciais inválidas` em vez de `500`. Cadeia
    completa funcionando.

---

## 6. Outras causas possíveis (menos prováveis, mas rápidas de checar)

- **Porta já ocupada por outro processo**: se `Test-NetConnection` disser
  `True` na porta 27017/4000/3000 mas o serviço esperado não estiver
  respondendo, outro programa pode estar usando a porta.
  ```powershell
  Get-NetTCPConnection -LocalPort 27017 | Select-Object OwningProcess
  Get-Process -Id <PID>
  ```
- **Firewall do Windows bloqueando conexão local**: raro para
  `127.0.0.1`→`127.0.0.1` (loopback quase nunca é filtrado), mas se o
  `mongod` estiver com `--bind_ip` diferente de `127.0.0.1`/`0.0.0.0`, ou se
  antivírus corporativo interceptar conexões locais, pode aparecer como
  timeout em vez de conexão recusada.
- **`.env` / `.env.local` com valores errados ou ausentes**: confira
  `BACKEND_URL` no frontend e `DATABASE_URL`/`PORT` no backend batem com o
  que está de fato rodando (ver seção 4). Um erro comum é o `.env.local` do
  Next não ser lido porque o `npm run dev` foi iniciado antes de o arquivo
  existir — reinicie o processo do Next depois de criar/editar `.env.local`.
- **Replica set não inicializado**: se o `mongod` subir mas o Prisma
  reclamar de transactions, rode manualmente
  `mongosh --eval "rs.initiate()" mongodb://127.0.0.1:27017` (o
  `start-mongo.ps1` já faz isso sozinho, mas pode falhar silenciosamente se
  o `mongod` ainda não tinha terminado de subir nos 3s de espera do script —
  rode de novo).
- **Antivírus/EDR bloqueando o `mongod.exe` portátil** por não ter
  assinatura/instalador reconhecido: seria visto como o processo morrendo
  segundos após iniciar, sem nada de relevante no `mongod.log`. Verifique o
  Visualizador de Eventos do Windows (Windows Logs → Application) por
  entradas do tipo "blocked" perto do horário do start.
- **Node/npm bloqueado pela Execution Policy do PowerShell**: sintoma
  diferente (erro `PSSecurityException` ao rodar `npm`, não um 500 de
  login) — corrigido uma vez por usuário com
  `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force`
  (seção 2.2, passo 0).

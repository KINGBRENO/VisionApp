# VisionApp

Aplicação de mensageria em tempo real com autenticação de usuários, histórico persistido em banco relacional e entrega instantânea via fila e WebSocket.

---

## Tecnologias Utilizadas

### Backend (`VisionApp/`)
- **Java 17**
- **Spring Boot 4.1.2**
  - `spring-boot-starter-webmvc` — API REST
  - `spring-boot-starter-data-jpa` — persistência ORM com Hibernate/JPA
  - `spring-boot-starter-amqp` — integração com RabbitMQ (`RabbitTemplate` e `@RabbitListener`)
  - `spring-boot-starter-websocket` — comunicação em tempo real com o frontend (`/ws/chat`)
  - `spring-boot-devtools` — reload em desenvolvimento
- **PostgreSQL Driver** — conexão JDBC com o banco de dados
- **Maven (`mvnw`)** — gerenciamento de dependências e build

### Frontend (`VisionApp-Frontend/VisionApp/`)
- **React 19** — biblioteca de interface
- **Vite 8** — servidor de desenvolvimento e build
- **Tailwind CSS 4** (`@tailwindcss/vite`) — estilização utilitária e tema customizado
- **React Router DOM 7** — navegação SPA (`/`, `/mensagens`, `/mensagem-privada`, `/Conversa`)
- **Axios** — comunicação HTTP com a API REST
- **WebSocket API (nativa)** — recebimento de mensagens em tempo real no navegador

### Infraestrutura (`docker-compose.yml`)
- **Docker Compose** — orquestração local dos serviços
- **PostgreSQL 16 (Alpine)** — armazenamento de usuários, conversas e mensagens (`visiondb`, porta `5433`)
- **RabbitMQ 3 Management (Alpine)** — mensageria assíncrona (`chat.exchange` → `chat.mensagens.queue`, porta AMQP `5672` e painel web `15672`)

---

## Arquitetura do Fluxo de Mensagens

1. O frontend envia uma mensagem via `POST /chat/enviarMensagem`.
2. O backend salva a mensagem no **PostgreSQL** (`mensagens`) e publica o evento no **RabbitMQ** (`chat.exchange` / routing key `chat.mensagem`).
3. O `ChatConsumer` (`@RabbitListener`) consome a fila `chat.mensagens.queue` e repassa para o `ChatWebSocketHandler`.
4. O `ChatWebSocketHandler` envia o JSON para todas as sessões **WebSocket** conectadas naquela conversa (`/ws/chat?conversaId={id}`), atualizando a tela dos participantes em tempo real.

---

## Estrutura do Repositório

```text
VA/
├── docker-compose.yml              # Containers PostgreSQL e RabbitMQ
├── README.md                       # Documentação do projeto
├── VisionApp/                      # Backend Spring Boot
│   ├── .env                        # Variáveis de ambiente (CORS_ALLOWED_ORIGINS)
│   └── src/main/java/com/example/VisionApp/
│       ├── config/                 # CorsConfig, RabbitMQConfig, WebSocketConfig, ChatWebSocketHandler
│       ├── controller/             # LoginController, ChatController, HomeController
│       ├── exception/              # GlobalExceptionHandler (@RestControllerAdvice)
│       ├── model/                  # Usuario, Conversa, Mensagem
│       ├── repository/             # UsuarioRepository, ConversaRepository, MensagemRepository
│       └── service/                # ChatConsumer (RabbitMQ listener)
└── VisionApp-Frontend/
    └── VisionApp/                  # Frontend React + Vite
        ├── .env                    # VITE_API_BASE_URL
        └── src/
            ├── components/chat/    # ChatSidebar, ChatArea, ChatHeader, ChatInput, MessageBubble, ConversationItem
            ├── pages/              # login.jsx, mensagens.jsx, mensagemPrivada.jsx, Conversa.jsx
            └── services/           # api.js, chatService.js
```

---

## Como Executar Localmente

### 1. Subir PostgreSQL e RabbitMQ (Docker)
Na pasta raiz `VA/`:
```powershell
docker compose up -d
```
- **PostgreSQL:** `localhost:5433` (banco `visiondb`, usuário/senha `postgres`)
- **RabbitMQ Management:** `http://localhost:15672` (usuário/senha `guest`)

### 2. Executar o Backend
Confira o arquivo `VisionApp/.env`:
```env
CORS_ALLOWED_ORIGINS=http://localhost:5173
```
Inicie o Spring Boot dentro de `VisionApp/`:
```powershell
cd VisionApp
.\mvnw.cmd spring-boot:run
```
API disponível em `http://localhost:8080`.

### 3. Executar o Frontend
Confira o arquivo `VisionApp-Frontend/VisionApp/.env`:
```env
VITE_API_BASE_URL=http://localhost:8080
```
Instale as dependências e rode o Vite dentro de `VisionApp-Frontend/VisionApp/`:
```powershell
cd VisionApp-Frontend\VisionApp
npm install
npm run dev
```
Aplicação disponível em `http://localhost:5173`.

---

## Principais Endpoints

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/auth/login` | Autentica usuário por `username` e `senha` |
| `GET` | `/chat/BuscarConversa/{usuarioId}` | Lista as conversas do usuário |
| `POST` | `/chat/novaConversa` | Cria ou retorna uma conversa entre dois usuários por `username` |
| `GET` | `/chat/buscarMensagem/{conversaId}` | Retorna o histórico de mensagens ordenado por data |
| `POST` | `/chat/enviarMensagem` | Salva a mensagem no PostgreSQL e publica no RabbitMQ |
| `WS` | `/ws/chat?conversaId={id}` | Canal WebSocket em tempo real da conversa |

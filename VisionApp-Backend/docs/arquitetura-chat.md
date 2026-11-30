# Arquitetura do Chat - VisionApp

Documentação arquitetural do módulo de chat em tempo real do **VisionApp**, utilizando **Spring Boot (MVC)**, **RabbitMQ** (mensageria de alta performance), **Banco de Dados Relacional** (histórico persistente) e preparação para **Criptografia de Ponta a Ponta (E2EE)**.

---

## 1. Diagrama Arquitetural

```mermaid
flowchart TD
    subgraph CLIENTES["🖥️ Clientes (Navegadores / Apps)"]
        P1["👤 Pessoa 1<br/><i>(Cifra o texto no client)</i>"]
        P2["👤 Pessoa 2<br/><i>(Decifra o texto no client)</i>"]
    end

    subgraph BACKEND["☕ Spring Boot (VisionApp Backend)"]
        WS["🌐 WebSocket / REST Controller<br/><code>ChatController</code>"]
        SVC["⚙️ Regras de Negócio<br/><code>ChatService</code>"]
        REPO["🗄️ Acesso a Dados<br/><code>MensagemRepository</code>"]
        PROD["📤 Rabbit Producer<br/><code>RabbitTemplate</code>"]
        CONS["📥 Rabbit Consumer<br/><code>@RabbitListener</code>"]
    end

    subgraph BROKER["🐰 RabbitMQ Broker (Em Memória / Tempo Real)"]
        EX["🔀 Direct Exchange<br/><code>chat.exchange</code>"]
        Q1["📬 Fila Pessoa 1<br/><code>fila.pessoa1</code>"]
        Q2["📬 Fila Pessoa 2<br/><code>fila.pessoa2</code>"]
    end

    subgraph BANCO["💾 Banco de Dados Persistente"]
        DB[("PostgreSQL / H2<br/><i>Tabela: mensagens</i><br/>(Histórico Cifrado)")]
    end

    %% Fluxo de Envio
    P1 -- "1. Envia msg cifrada" --> WS
    WS --> SVC
    
    %% Fluxo de Persistência
    SVC -- "2. Salva histórico permanente" --> REPO
    REPO --> DB

    %% Fluxo de Mensageria
    SVC -- "3. Publica com routingKey='pessoa2'" --> PROD
    PROD --> EX
    EX -- "4. Roteia para destinatário" --> Q2
    Q2 --> CONS
    CONS -- "5. Push em tempo real (WebSocket)" --> P2

    %% Fluxo de Histórico
    P2 -. "Abrir tela: busca histórico antigo (GET)" .-> WS
    REPO -. "Retorna msgs anteriores" .-> P2
```

---

## 2. Divisão de Responsabilidades

| Componente | Tecnologia | Papel no Sistema |
| :--- | :--- | :--- |
| **Clientes** | HTML/JS ou Mobile | Cifram as mensagens localmente com a chave pública do destinatário e decifram mensagens recebidas usando a chave privada local. |
| **API / Controller** | Spring Boot (MVC / WebSocket) | Ponto de entrada das requisições HTTP e conexões WebSocket. |
| **Mensageria** | RabbitMQ | Entrega de mensagens em milissegundos via filas exclusivas por destinatário (`fila.pessoa1`, `fila.pessoa2`). |
| **Armazenamento** | H2 (Dev) / PostgreSQL (Prod) | Guarda o histórico de conversas cifradas para recarregar quando o usuário reabrir o app. |

---

## 3. Ciclo de Vida da Mensagem

1. **Criptografia na Origem:** O navegador da Pessoa 1 criptografa a mensagem antes do envio. O backend nunca tem acesso ao texto puro.
2. **Recepção no Backend:** O `ChatController` recebe o payload cifrado.
3. **Persistência do Histórico:** O `ChatService` aciona o `MensagemRepository` para salvar o registro no banco de dados.
4. **Publicação no RabbitMQ:** O `RabbitTemplate` envia a mensagem para o Exchange (`chat.exchange`) com a chave de roteamento do destinatário (ex: `"pessoa2"`).
5. **Roteamento:** O RabbitMQ deposita a mensagem exclusivamente na fila da pessoa de destino (`fila.pessoa2`).
6. **Consumo e Push:** O `@RabbitListener` do Spring captura a mensagem da fila e despacha via WebSocket diretamente para a tela da Pessoa 2.
7. **Decifração no Destino:** O navegador da Pessoa 2 decifra o conteúdo e renderiza na tela.

---

## 4. Modelo de Dados da Mensagem

Estrutura sugerida para a entidade de banco de dados (`Mensagem.java`):

```java
@Entity
@Table(name = "mensagens")
public class Mensagem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String remetenteId;

    @Column(nullable = false)
    private String destinatarioId;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String conteudoCifrado;

    private String ivSalt;

    @Column(nullable = false)
    private LocalDateTime timestamp;

    private Boolean lido = false;

    // Getters e Setters
}
```

---

## 5. Como subir a infraestrutura local (Docker)

Comando para iniciar o broker RabbitMQ com painel web:

```powershell
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management
```

* **Conexão Spring Boot:** `localhost:5672`
* **Painel Web:** `http://localhost:15672` (Usuário: `guest` / Senha: `guest`)

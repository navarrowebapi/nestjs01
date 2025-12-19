# NestJS 01 - Projeto Base com Arquitetura DDD

Projeto NestJS em TypeScript seguindo arquitetura orientada a domínio (DDD) e boas práticas de desenvolvimento corporativo.

## 🏗️ Arquitetura

O projeto segue uma arquitetura modular e orientada a domínio, separando claramente as responsabilidades:

```
src/
├─ modules/           # Módulos de domínio
│  └─ users/         # Módulo de usuários
│     ├─ domain/     # Entidades e interfaces de repositório
│     ├─ application/# Casos de uso e DTOs
│     └─ infrastructure/ # Implementações (ORM, controllers)
├─ config/           # Configurações da aplicação
├─ prisma/           # Configuração do Prisma ORM
├─ common/           # Componentes compartilhados
│  ├─ decorators/    # Decorators customizados
│  ├─ filters/       # Exception filters
│  ├─ interceptors/  # Interceptors
│  └─ pipes/         # Validation pipes
└─ health/           # Health check endpoint
```

## 🚀 Tecnologias

- **NestJS** - Framework Node.js progressivo
- **TypeScript** - Linguagem de programação
- **PostgreSQL** - Banco de dados relacional
- **Prisma** - ORM moderno e type-safe
- **Pino** - Logger estruturado e performático
- **class-validator** - Validação de DTOs
- **class-transformer** - Transformação de objetos

## 📋 Pré-requisitos

- Node.js (v18 ou superior)
- PostgreSQL (v12 ou superior) **OU** Docker e Docker Compose
- npm ou yarn

## 🔧 Instalação

### Opção 1: Usando Docker (Recomendado)

1. Clone o repositório:
```bash
git clone <repository-url>
cd nestjs01
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp env.example .env
```

4. Inicie o PostgreSQL com Docker:
```bash
docker-compose up -d
```

5. Gere o cliente Prisma:
```bash
npm run prisma:generate
```

6. Execute as migrations:
```bash
npm run prisma:migrate
```

### Opção 2: PostgreSQL Local

1. Clone o repositório:
```bash
git clone <repository-url>
cd nestjs01
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp env.example .env
```

4. Edite o arquivo `.env` com suas credenciais do PostgreSQL:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/nestjs01?schema=public"
```

5. Crie o banco de dados manualmente:
```bash
psql -U postgres
CREATE DATABASE nestjs01;
\q
```

6. Gere o cliente Prisma:
```bash
npm run prisma:generate
```

7. Execute as migrations:
```bash
npm run prisma:migrate
```

## 🏃 Executando a aplicação

### Desenvolvimento
```bash
npm run start:dev
```

### Produção
```bash
npm run build
npm run start:prod
```

A aplicação estará disponível em `http://localhost:3000`

## 📖 Documentação Swagger

A documentação interativa da API está disponível em:

```
http://localhost:3000/api/docs
```

O Swagger permite:
- Visualizar todos os endpoints disponíveis
- Testar os endpoints diretamente na interface
- Ver exemplos de requisições e respostas
- Entender os schemas dos DTOs

## 🐳 Comandos Docker Úteis

```bash
# Iniciar PostgreSQL
docker-compose up -d

# Ver logs do PostgreSQL
docker-compose logs -f postgres

# Parar PostgreSQL
docker-compose down

# Parar e remover volumes (apaga dados)
docker-compose down -v

# Verificar status
docker-compose ps
```

## 📚 Endpoints da API

### Health Check
```
GET /api/health
```

### Usuários

#### Criar usuário
```
POST /api/users
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com"
}
```

#### Listar usuários (com paginação)
```
GET /api/users?page=1&limit=10
```

#### Buscar usuário por ID
```
GET /api/users/:id
```

#### Atualizar usuário
```
PATCH /api/users/:id
Content-Type: application/json

{
  "name": "João Santos",
  "email": "joao.santos@example.com"
}
```

#### Deletar usuário
```
DELETE /api/users/:id
```

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes com cobertura
npm run test:cov

# Testes e2e
npm run test:e2e
```

## 📝 Scripts Disponíveis

- `npm run build` - Compila o projeto TypeScript
- `npm run start` - Inicia a aplicação
- `npm run start:dev` - Inicia em modo desenvolvimento (watch)
- `npm run start:prod` - Inicia em modo produção
- `npm run lint` - Executa o linter
- `npm run format` - Formata o código com Prettier
- `npm run prisma:generate` - Gera o cliente Prisma
- `npm run prisma:migrate` - Executa migrations
- `npm run prisma:studio` - Abre o Prisma Studio

## 🏛️ Decisões Arquiteturais

### Separação de Responsabilidades

1. **Domain Layer**: Contém as entidades de negócio e interfaces de repositório. Esta camada é independente de frameworks e bibliotecas externas.

2. **Application Layer**: Contém os casos de uso (services) e DTOs. Esta camada orquestra as operações de negócio.

3. **Infrastructure Layer**: Contém as implementações concretas (Prisma, controllers HTTP). Esta camada depende das outras camadas.

### Inversão de Dependência

Os repositórios são abstraídos por interfaces (`IUserRepository`), permitindo que a camada de aplicação dependa de abstrações, não de implementações concretas. Isso facilita testes e troca de implementações.

### DTOs Explícitos

Cada operação possui DTOs específicos para entrada (`CreateUserDto`, `UpdateUserDto`) e saída (`UserResponseDto`), garantindo tipagem forte e validação adequada.

### Respostas Padronizadas

Todas as respostas da API seguem o formato `ApiResponseDto`, garantindo consistência e facilitando o consumo pela aplicação cliente.

### Validação Global

A validação é aplicada globalmente através de pipes, garantindo que todos os dados de entrada sejam validados antes de chegar aos controllers.

### Logging Estruturado

Utilização do Pino para logs estruturados, facilitando análise e monitoramento em produção.

## 📄 Licença

MIT


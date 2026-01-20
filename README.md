# Saas Web

Este projeto é uma aplicação web SaaS desenvolvida com [Angular CLI](https://github.com/angular/angular-cli) versão 20.3.14.

## Tecnologias Utilizadas

*   **Angular v20**: Framework principal para desenvolvimento frontend.
*   **Tailwind CSS v4**: Framework de utilitários CSS para estilização rápida e responsiva.
*   **Angular Material**: Componentes de UI modernos e acessíveis.
*   **RxJS**: Biblioteca para programação reativa.
*   **Express**: Servidor web para fins de SSR (Server-Side Rendering).
*   **Docker**: Containerização da aplicação para fácil deploy.

## Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

*   [Node.js](https://nodejs.org/) (versão 22 ou superior recomendada)
*   [Docker](https://www.docker.com/) (opcional, mas recomendado para rodar via container)

## Instalação

1.  Clone este repositório:
    ```bash
    git clone <url-do-repositorio>
    cd saas-web
    ```

2.  Instale as dependências do projeto via npm:
    ```bash
    npm install
    ```

## Rodando o Projeto

### Ambiente de Desenvolvimento (Local)

Para rodar a aplicação em modo de desenvolvimento (com hot-reload):

```bash
npm start
```
Ou diretamente via Angular CLI:
```bash
ng serve
```

Acesse `http://localhost:4200/` no seu navegador. A aplicação será recarregada automaticamente ao salvar alterações nos arquivos de código.

### Build de Produção

Para compilar o projeto para produção (os arquivos serão gerados na pasta `dist/`):

```bash
npm run build
```

## Docker

O projeto já vem configurado com `Dockerfile` e `docker-compose.yml` para facilitar a execução em containers.

### Usando Docker Compose (Recomendado)

Para subir a aplicação completa utilizando o Docker Compose:

1.  Pare containers antigos (se houver), construa a imagem e suba o serviço:
    ```bash
    docker compose down
    docker compose build --no-cache
    docker compose up
    ```

2.  Acesse a aplicação em `http://localhost:80` (conforme configuração padrão do nginx).

### Usando Docker Manualmente

Se preferir utilizar os comandos do Docker diretamente:

1.  Construa a imagem Docker:
    ```bash
    docker build -t saas-web .
    ```

2.  Rode o container mapeando a porta 80:
    ```bash
    docker run -p 80:80 saas-web
    ```

## Testes

### Testes Unitários

Para executar os testes unitários via [Karma](https://karma-runner.github.io):

```bash
npm test
```

## Estrutura de Scripts

Os seguintes scripts estão definidos no `package.json`:

*   `start`: Inicia o servidor de desenvolvimento (`ng serve`).
*   `build`: Compila a aplicação para produção.
*   `watch`: Compila a aplicação em modo de desenvolvimento observando mudanças.
*   `test`: Roda os testes unitários.

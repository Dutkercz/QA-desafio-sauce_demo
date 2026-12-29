# Testes automatizados com Cypress

Projeto de testes E2E na loja de demonstração [Sauce Demo](https://www.saucedemo.com/).

## Requisitos

- Node.js e npm instalados
- Acesso à internet para abrir o Sauce Demo

## Instalação

Na pasta do projeto, instale as dependências:

```bash
npm install
```

## Como executar

Para executar os testes no terminal, em modo headless:

```bash
npm test
```

Para abrir a interface do Cypress e executar os testes interativamente:

```bash
npm run test:open
```

Na interface, selecione **E2E Testing**, escolha um navegador e abra o arquivo de teste desejado.

## Cenários cobertos

### Login

- Login com credenciais válidas e acesso ao catálogo
- Mensagem de erro para usuário bloqueado
- Mensagem de erro para senha incorreta
- Validação do usuário obrigatório
- Validação da senha obrigatória

### Catálogo

- Comparação do nome e preço do produto entre catálogo e detalhes
- Ordenação dos produtos do menor para o maior preço

### Carrinho e checkout

- Conferência do produto e quantidade no carrinho
- Conclusão de pedido com confirmação
- Remoção de um produto e atualização do contador
- Validação de CEP obrigatório no checkout
- Cancelamento do checkout e retorno ao carrinho
- Conferência do subtotal e do total com imposto para dois produtos
- Fluxo de compra com vários produtos

## Estrutura

```text
cypress/
├── e2e/             # Especificações dos testes E2E
├── fixtures/        # Dados de teste
├── pages/           # Page Objects
└── support/         # Configuração e comandos de suporte do Cypress
cypress.config.js   # URL base e configuração do Cypress
```

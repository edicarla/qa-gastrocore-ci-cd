# QA GastroCore – Automação de Testes E2E e CI/CD

Projeto de automação de testes End-to-End (E2E) desenvolvido com Playwright e TypeScript, utilizando o ambiente GastroCore Lab.

## Tecnologias utilizadas

- Node.js
- TypeScript
- Playwright
- GitHub Actions
- Git e GitHub

## Ambiente de testes

[https://lab.gastrocore.cesic.com.br](https://lab.gastrocore.cesic.com.br)

## Status da Pipeline

![QA E2E](https://github.com/edicarla/qa-gastrocore-ci-cd/actions/workflows/qa-e2e.yml/badge.svg)

## Cenários automatizados

| ID | Cenário |
|---|---|
| QA-01 | Verificar a exibição da tela inicial do GastroCore |
| QA-02 | Verificar os campos de login |
| QA-03 | Verificar a página do Portal APONTI |

## Estratégia de testes e CI/CD

Os testes automatizados foram desenvolvidos com Playwright e TypeScript para validar funcionalidades essenciais do ambiente GastroCore Lab. A pipeline CI/CD utiliza GitHub Actions para executar os testes automaticamente a cada push na branch main e em Pull Requests direcionados para main. O Chromium é utilizado como navegador padrão, com opção de execução manual em Firefox e WebKit. Em caso de falha, são configuradas tentativas adicionais, captura de screenshots e traces. Ao final da execução, o relatório HTML é publicado como Artifact, com retenção de sete dias.

## Como executar os testes localmente

Instalar as dependências:

```bash
npm install
```

Instalar os navegadores:

```bash
npx playwright install
```

Executar os testes no Chromium:

```bash
npm test -- --project=chromium
```

Executar todos os projetos configurados:

```bash
npx playwright test
```

Abrir o relatório HTML:

```bash
npx playwright show-report
```

## Repositório

[GitHub – qa-gastrocore-ci-cd](https://github.com/edicarla/qa-gastrocore-ci-cd)
# TASKFLOW API

## SOBRE

 Taskflow Api é um organizador de tarefas por categorias, desenvolvida em **Node.js, Express e PostgreSql**, totalmente **open source**.

## TECNOLOGIAS UTILIZADAS

 - Express
 - Cors
 - Jsonwebtoken
 - Argon2
 - Dotenv
 - Cookie-parser
 - Zod
 - Helmet
 - Pg

## LINGUAGENS UTILIZADAS

- JavaScript + Node.js

### VERSÕES DAS TECNOLOGIAS

 - Node V22.23.5
 - Npm 10.9.1

As versões das dependências se encontram no arquivo `package.json`, elas são instaladas automaticamente ao dar o comando `npm install`.

## FUNCIONALIDADES

- [X] Cadastro usuário
- [X] Login usuário
- [X] Logout usuário
- [X] Deletar usuário
- [X] Atualizar senha

## ROTAS

| METODOS | ROTAS | DESCRIÇÃO |
|---|---|---|
| POST | /signup | Cadastro |
| POST | /login | Login |
| POST | /logout | Sair da conta |
| GET | /me | Dados do usuário |
| DELETE | /delete | Deletar usuário |
| PATCH | /updatePass | Atualizar senha|

## BANCO DE Dados

### Acode mobile

 - Instale um plugin compatível com **PostgreSql**, recomendado **Postgresql
 do Sanjeet Kumar**.
 - Configurar a conexão com banco.
 - Abra o arquivo `src/database/taskflow.sql` é executar-lo clicando no triângulo ao lado dos três pontos.

### VScode

  - Instale a extensão **PostgreSql da Microsoft**.
  - Configurar a conexão com banco.
  - Abra o arquivo `src/database/taskflow.sql` é execute as consultas.

# INSTALAÇÃO

## 1. Clonar repositório

```
 git clone https://github.com/wesleyrenansilva98-dev/taskflow-api.git
```

## 2. Entrar na pasta do projeto

```
  cd <nome_da_pasta>
```

## 3. Instalar as dependências

```
  npm install
```

## 4. Configurar variáveis de ambiente

```
 PORT=
 DATABASE_URL=
 JWT_SECRET=
 NODE_ENV=
```

## 5. Iniciar

### 1.1 Testar conexão com banco

```
  npm run connection
```

### 1.2 Desenvolvimento

```
  npm run dev
```

### 1.3 Produção

```
  npm start
```

## PRÓXIMAS ATUALIZAÇÕES

- [ ] CRUD categorias
- [ ] CRUD atividades
- [ ] Mais segurança contra ataques
- [ ] Novas funcionalidades

## CONSIDERAÇÕES FINAIS

 Esse projeto tem como meio educacional com apredendizado na área Back-end.
 O projeto está sofrendo atualizações constante para melhorar a experiência.
 Não atualizada todo dia pois o projeto está sendo feito pelo celular.
 
## AUTOR

Desenvolvido por Wesley Renan.
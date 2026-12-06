# TASKFLOW API

## SOBRE

 Taskflow Api é um organizador de tarefas por categorias, desenvolvida em **Node.js, Express e PostgreSql**, totalmente **open source**.

## LAST UPDATE V2.2.1

 - [X] Adicionado sessão do usuário.
 - [X] Sessão do usuário agora é registrada no banco.
 - [X] Ao deletar o usuário os itens relacionados a ele sarão excluídos automaticamente.
 - [X] Middleware de autenticação do usuário atualizado.
 - [X] Adicionado criação de categorias.
 - [X] Adicionado listagem de categorias do usuário cada uma com as suas.
 - [X] Adicionado nova tabelas no arquivo `src/database/taskflow.sql`.

## TECNOLOGIAS UTILIZADAS

 | TECNOLOGIAS | DESCRIÇÃO |
|---|---|
| Express | Fremework flexível para Node.js. |
| Helmet | Middleware de segurança para cabeçalho HTTP. |
| Argon2 | Hash de senha. |
| Cors | Compartilhamento de recursos entre  diferentes origens. |
| Cookie-parser | Permite enviar cookies para o servidor. |
| Jsonwebtoken | Autenticação do usuário. |
| Dotenv | Carregar variáveis do ambiente. |
| Pg | Conexão com banco de dados. |
| Zod | Validação dos dados. |

## LINGUAGEM UTILIZADA + AMBIENTE DE EXECUÇÃO

 - JavaScript
 - Node V22.23.5
 - Npm 10.9.1

As versões das dependências se encontram no arquivo `package.json`, elas são instaladas automaticamente ao executar o comando `npm install`.

## FUNCIONALIDADES

  ### Usuário
  - [X] Cadastro usuário.
  - [X] Login usuário.
  - [X] Sessão do usuário controlada.
  - [X] Logout usuário.
  - [X] Deletar usuário.
  - [X] Atualizar senha.
    
  ### Categoria
  
  - [X] Criar categoria.
  - [X] Listagem daa categorias.

## ROTAS

### Usuário

| METODOS | ROTAS | DESCRIÇÃO |
|---|---|---|
| POST | /taskflow/user/signup | Cadastro do usuário.|
| POST | /taskflow/user/login | Login do usuário. |
| POST | /taskflow/user/logout | Sair da conta. |
| GET | /taskflow/user/me | Dados do usuário. |
| DELETE | /taskflow/user/delete | Deletar usuário. |
| PATCH | /taskflow/user/updatePass | Atualizar senha. |

### Categoria

| METODOS | ROTAS | DESCRIÇÃO |
|---|---|---|
| POST | /taskflow/category/create | Criação da categoria |
| GET | /taskflow/category/list | Listagem das categorias |

## EXECUÇÃO DAS TABELAS DO BANCO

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
  cd taskflow-api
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

OBS: **Recomendado usar banco de dados do SupaBase pois na conexão é tradado o certificado CA.**

## 5. Iniciar

### 1.1 Testar conexão com banco + função

Cole os comandos abaixo dentro do arquivo `src/config/connection.js`.

```
  import "dotenv/config";
```

```
  async function msg() {
    try {
      const { rows } = await pool.query("SELECT NOW()");
      console.log(rows[0]);
    } catch (err) {
      console.error("Erro na conexão: ", err)
    } finally {
     await pool.end();
    }
  }

  msg();
```
Execute o comando abaixo no terminal.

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

  ### ATUALIZAÇÃO DE AMANHÃ
    - [ ] Resto do CRUD das categorias
    - [ ] Começo do CRUD das atividades
    - [ ] Atualização da documentação
    - [ ] Limpar sessão expirada automaticamente após o login
    - [ ] entre outros.
    Amanhã ás 18:00 PM, Domingo 06/12/2026 V2.3.0.

## CONSIDERAÇÕES FINAIS

 Esse projeto tem como meio educacional com apredendizado na área Back-end.
 O projeto está sofrendo atualizações constante para melhorar a experiência.
 Não atualizada todo dia pois o projeto está sendo feito pelo celular.
 
## AUTOR

Desenvolvido por Wesley Renan.
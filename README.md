# Snapbot

## Tecnologias Utilizadas

### Back-end (Laravel)
- **Framework:** Laravel 12
- **Linguagem:** PHP ^8.2
- **ORM:** Eloquent
- **Gerenciador de dependências:** Composer
- **Ferramentas:** Laravel Tinker, Laravel Pint, Laravel Sail, PHPUnit, FakerPHP, Mockery, Nunomaduro Collision, Laravel Pail
- **Build/Dev:** Vite, TailwindCSS, Laravel Vite Plugin, Concurrently

### Front-end (Angular)
- **Framework:** Angular 20
- **Linguagem:** TypeScript
- **UI:** Angular Material, SCSS
- **SSR:** Angular Universal
- **Build/Dev:** Angular CLI, Express
- **Testes:** Jasmine, Karma

## Como Rodar o Projeto

### Pré-requisitos
- Node.js (recomendado v18+)
- PHP (>= 8.2)
- Composer
- MySQL ou SQLite (configurável)
- Angular CLI (`npm install -g @angular/cli`)

### Back-end (Laravel)
1. Instale as dependências:
   ```powershell
   cd Back-end
   composer install
   npm install
   ```
2. Configure o ambiente:
   - Copie `.env.example` para `.env` e ajuste as variáveis conforme necessário.
   - Gere a chave da aplicação:
     ```powershell
     php artisan key:generate
     ```
   - Execute as migrações:
     ```powershell
     php artisan migrate
     ```
3. Inicie o servidor:
   ```powershell
   php artisan serve
   ```
   O back-end estará disponível em `http://localhost:8000`.

### Front-end (Angular)
1. Instale as dependências:
   ```powershell
   cd Front-end
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```powershell
   ng serve
   ```
   O front-end estará disponível em `http://localhost:4200`.

## Testes

- **Back-end:**  
  Execute os testes com:
  ```powershell
  php artisan test
  ```
- **Front-end:**  
  Execute os testes unitários com:
  ```powershell
  ng test
  ```

## Informações Adicionais

- O projeto utiliza Vite para build rápido e TailwindCSS para estilização.
- O SSR (Server Side Rendering) está disponível via Angular Universal.
- Para rodar ambos os projetos simultaneamente, utilize o script de desenvolvimento do Laravel:
  ```powershell
  npm run dev
  ```
  (Executa servidor Laravel, fila, logs e Vite em paralelo)

- Documentação oficial:
  - [Laravel](https://laravel.com/docs)
  - [Angular](https://angular.dev/tools/cli)

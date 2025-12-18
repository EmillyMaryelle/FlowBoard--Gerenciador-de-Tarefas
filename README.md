# FlowBoard - Gerenciador de Tarefas

Este projeto é uma aplicação web de gerenciamento de tarefas (CRUD) desenvolvida com HTML, CSS e JavaScript. Abaixo estão os requisitos solicitados e os detalhes de como cada um foi implementado.

## Requisitos do Projeto

### (0,5) Interface de Usuário (UI)
*   Crie uma interface de usuário fácil de usar.
*   Inclua campos para inserir o título e a descrição da tarefa.
*   Exiba a lista de tarefas com opções para editar e excluir cada tarefa.

### (0,5) Funcionalidade
*   Implemente a lógica necessária em JavaScript para realizar as operações CRUD.
*   Garanta que as operações de CRUD estejam conectadas aos botões de interface do usuário.

### (0,1) Armazenamento
*   Você pode armazenar os dados localmente usando lista ou objetos para armazenar os dados.

### (0,1) Estilização
*   Utilize CSS para estilizar a aplicação de forma agradável e responsiva.

### (0,1) Validação
*   Adicione validação de entrada para garantir que o usuário não insira tarefas em branco.

### (0,1) Experiência do Usuário
*   Certifique-se de que a experiência do usuário seja suave e intuitiva.

### (0,1) Filtrar Tarefas
*   Implemente uma pesquisa para filtrar tarefas.
*   Adicione a capacidade de marcar tarefas como concluídas ou não concluídas.

---

## Detalhes da Implementação


### Funcionalidade (JavaScript)
Toda a lógica está encapsulada no arquivo `script.js`:
*   **CRUD Completo**:
    *   **Create**: Função `addTask()` captura dados do formulário e cria novos objetos de tarefa.
    *   **Read**: Função `renderTasks()` percorre o array de tarefas e gera o HTML dinamicamente.
    *   **Update**: Funções `prepareEdit()` e `updateTask()` permitem alterar tarefas existentes.
    *   **Delete**: Função `deleteTask()` remove itens do array e atualiza a interface.
*   **Eventos**: Listeners foram configurados para cliques nos botões e submissão do formulário.

### Armazenamento
*   **LocalStorage**: A persistência dos dados foi implementada usando a API `localStorage` do navegador. As tarefas são salvas automaticamente em formato JSON sempre que uma alteração (adição, edição, exclusão, conclusão) ocorre, garantindo que os dados não sejam perdidos ao recarregar a página.

### Experiência do Usuário (UX)
*   **Feedback Visual**: Botões mudam de cor ao passar o mouse (`hover`) e transições suaves foram adicionadas a todos os elementos interativos.

### Filtrar e Marcar Tarefas
*   **Pesquisa em Tempo Real**: Uma barra de busca foi posicionada estrategicamente abaixo do formulário. Ela filtra as tarefas exibidas instantaneamente conforme o usuário digita, buscando tanto no título quanto na descrição.
*   **Conclusão de Tarefas**: O sistema de checkbox move automaticamente a tarefa da coluna "Pendentes" para "Concluídas" (e vice-versa), alterando também seu estilo visual (tachado/opacity) para indicar o estado.

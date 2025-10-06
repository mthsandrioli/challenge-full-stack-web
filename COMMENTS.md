API:
    1. Optei por utilizar PostgreSQL como banco de dados e TypeORM para facilitar a escrita das queries;
    2. Na minha máquina local estou rodando o banco de dados em um container Docker, DBeaver para monitorar o banco e Insomnia (ou Postman) para testar os endpoints;
    3. Implementei testes unitários utilizando jest e supertest;
    4. Por se tratar de um projeto pequeno, não implementei migrations;
    5. As configurações de conexão com o banco encontram-se no arquivo .env;

FRONT:
    1. Para estilização optei pelo styled-components, pela simplicidade da implementação e familiaridade que tenho com a ferramenta;
    2. Para consultas à API estou utilizando o axios e para navegação entre páginas o react-router-dom;
    3. Com mais tempo disponível para a entrega, provavelmente implementaria login e autenticação do usuário, além de testes unitários para o front também.
    4. Tomei a liberdade de alterar o layout, conforme instruído na descrição da tarefa. Espero que gostem!

Para testar, basta criar challange_db (alterar as credenciais do banco em .env, se necessário). Rodar "npm start" para iniciar o servidor e "npm run dev" para o front. 
Qualquer dúvida ou dificuldade, estou a disposição.

OBS: Acabei não utilizando o git. Por se tratar de um projeto de rápida implementação, subi o projeto apenas depois de concluído para meu repositório. 
Apenas depois de finalizá-lo, percebi que seria um dos critérios de avaliação. Este foi o único ponto que identifiquei que ficou faltando, os demais requisitos 
(incluindo todos os obrigatórios) estão sendo atendidos.  

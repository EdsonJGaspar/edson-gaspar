import type { Roadmap } from "@/src/types/roadmap-explorer";

/** Dados de demonstração da estrutura; substituir pela camada de dados real. */
export const mockRoadmaps: Roadmap[] = [
  {
    id: "ia-aplicada",
    title: "[EXEMPLO] IA aplicada",
    icon: "brain",
    stages: [
      {
        id: "ia-fundamentos",
        order: 1,
        title: "Fundamentos",
        accent: "primary",
        introduction: "O essencial para começar com confiança.",
        groups: [
          {
            id: "ia-modelos",
            title: "Modelos e linguagens",
            description:
              "Compreender o que um modelo consegue fazer e onde começa o seu limite.",
            topics: [],
          },
          {
            id: "ia-prompts",
            title: "Engenharia de prompts",
            description:
              "Formular instruções claras, testar variações e validar respostas.",
            topics: [],
          },
          {
            id: "ia-dados",
            title: "Dados e privacidade",
            description:
              "Preparar informação para contexto sem expor dados sensíveis.",
            topics: [],
          },
          {
            id: "ia-fluxos",
            title: "Fluxos automatizados",
            description:
              "Ligar ferramentas e etapas numa rotina repetível e verificável.",
            topics: [],
          },
        ],
      },
    ],
  },
  {
    id: "java-backend",
    title: "[EXEMPLO] Java Backend",
    icon: "server",
    stages: [
      {
        id: "java-base",
        order: 1,
        title: "Base",
        accent: "primary",
        introduction: "A base da linguagem e do projeto.",
        groups: [
          {
            id: "java-linguagem",
            title: "Linguagem Java",
            description:
              "Tipos, coleções, exceções e a sintaxe usada no dia a dia.",
            topics: [
              {
                id: "java-colecoes",
                title: "Coleções e streams",
                description:
                  "Escolher estruturas de dados e processar sequências com clareza.",
                materials: [
                  {
                    id: "mat-java-colecoes-doc",
                    title: "Documentação oficial de coleções",
                    url: "https://docs.oracle.com/javase/tutorial/collections/",
                    kind: "article",
                  },
                  {
                    id: "mat-java-streams-video",
                    title: "Streams explicados passo a passo",
                    url: "https://www.youtube.com/results?search_query=java+streams+tutorial",
                    kind: "video",
                  },
                ],
              },
              {
                id: "java-excecoes",
                title: "Tratamento de erros",
                description:
                  "Distinguir falhas esperadas de erros de programação.",
                materials: [
                  {
                    id: "mat-java-excecoes-doc",
                    title: "Guia de exceções",
                    url: "https://docs.oracle.com/javase/tutorial/essential/exceptions/",
                    kind: "article",
                  },
                ],
              },
            ],
          },
          {
            id: "java-ferramentas",
            title: "Ferramentas do projeto",
            description:
              "Construção, dependências e testes desde o primeiro dia.",
            topics: [
              {
                id: "java-maven",
                title: "Maven e Gradle",
                description: "Gerir dependências e ciclos de vida de compilação.",
                materials: [
                  {
                    id: "mat-java-maven-course",
                    title: "Curso de Maven para iniciantes",
                    url: "https://maven.apache.org/guides/getting-started/",
                    kind: "course",
                  },
                ],
              },
              {
                id: "java-testes",
                title: "Testes unitários",
                description: "Escrever testes com JUnit e manter a confiança nas alterações.",
                materials: [
                  {
                    id: "mat-java-junit-doc",
                    title: "Introdução ao JUnit 5",
                    url: "https://junit.org/junit5/docs/current/user-guide/",
                    kind: "article",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "java-api",
        order: 2,
        title: "APIs e persistência",
        accent: "warning",
        introduction: "Serviços claros e dados bem guardados.",
        groups: [
          {
            id: "java-spring",
            title: "Spring Boot",
            description:
              "Injeção de dependências, configuração e exposição de endpoints.",
            topics: [
              {
                id: "java-rest",
                title: "Serviços REST",
                description: "Modelar rotas, validar entrada e devolver respostas consistentes.",
                materials: [
                  {
                    id: "mat-java-rest-doc",
                    title: "Construir uma API REST com Spring",
                    url: "https://spring.io/guides/gs/rest-service/",
                    kind: "course",
                  },
                ],
              },
              {
                id: "java-config",
                title: "Configuração e perfis",
                description: "Separar definições de desenvolvimento e produção.",
                materials: [
                  {
                    id: "mat-java-config-video",
                    title: "Perfis e propriedades no Spring Boot",
                    url: "https://www.youtube.com/results?search_query=spring+boot+profiles",
                    kind: "video",
                  },
                ],
              },
            ],
          },
          {
            id: "java-bd",
            title: "Base de dados",
            description: "Mapeamento relacional, migrações e consultas eficientes.",
            topics: [
              {
                id: "java-jpa",
                title: "JPA e Hibernate",
                description: "Mapear entidades e gerir o ciclo de vida do contexto.",
                materials: [
                  {
                    id: "mat-java-jpa-doc",
                    title: "Guia de acesso a dados com Spring",
                    url: "https://spring.io/guides/gs/accessing-data-jpa/",
                    kind: "course",
                  },
                ],
              },
              {
                id: "java-migracoes",
                title: "Migrações",
                description: "Versionar o esquema e aplicar alterações de forma segura.",
                materials: [
                  {
                    id: "mat-java-flyway-doc",
                    title: "Documentação de migrações",
                    url: "https://documentation.red-gate.com/flyway",
                    kind: "article",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "java-producao",
        order: 3,
        title: "Produção",
        accent: "success",
        introduction: "Testar, observar e entregar com segurança.",
        groups: [
          {
            id: "java-qualidade",
            title: "Qualidade e observabilidade",
            description: "Testes de integração, registos e métricas essenciais.",
            topics: [
              {
                id: "java-integracao",
                title: "Testes de integração",
                description: "Validar a aplicação com dependências reais controladas.",
                materials: [
                  {
                    id: "mat-java-testcontainers-doc",
                    title: "Testes com Testcontainers",
                    url: "https://java.testcontainers.org/",
                    kind: "article",
                  },
                ],
              },
              {
                id: "java-metricas",
                title: "Registos e métricas",
                description: "Tornar visíveis latência, erros e uso de recursos.",
                materials: [
                  {
                    id: "mat-java-actuator-doc",
                    title: "Spring Boot Actuator",
                    url: "https://docs.spring.io/spring-boot/reference/actuator/index.html",
                    kind: "article",
                  },
                ],
              },
            ],
          },
          {
            id: "java-entrega",
            title: "Entrega",
            description: "Empacotar o serviço e publicar com repetibilidade.",
            topics: [
              {
                id: "java-contentores",
                title: "Contentores",
                description: "Criar imagens pequenas e reproduzíveis para o serviço.",
                materials: [
                  {
                    id: "mat-java-docker-course",
                    title: "Contentores para aplicações Java",
                    url: "https://docs.docker.com/language/java/",
                    kind: "course",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

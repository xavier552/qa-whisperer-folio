export type ProjectShowcaseKey = "automation" | "api" | "performance" | "sql";

export const getProjectShowcasePath = (category: ProjectShowcaseKey): string =>
  `/projects/${category}`;

export type ShowcaseProjectSection = {
  title: string;
  items: string[];
};

export type ShowcaseProject = {
  title: string;
  overview: string;
  sections: ShowcaseProjectSection[];
  technologies: string[];
  githubUrl: string;
};

export type ProjectShowcase = {
  pageTitle: string;
  intro: string;
  projects: ShowcaseProject[];
  comingSoonMessage?: string;
};

export const projectShowcases = {
  automation: {
    pageTitle: "Automation Testing – Inside My QA Lab",
    intro:
      "A closer look at documented web and Android automation work, with repository links and implementation details from the projects themselves.",
    projects: [
      {
        title: "Selenium Automation Framework",
        overview:
          "A Java Selenium WebDriver framework using TestNG and Maven. The repository documents a Page Object Model structure and includes page classes and TestNG flows for a demo web application.",
        sections: [
          {
            title: "Testing approach",
            items: [
              "TestNG flows call reusable page classes to exercise browser workflows.",
              "The checked-in suite covers page navigation, forms, browser interactions, widgets, and a bookstore flow.",
            ],
          },
          {
            title: "Framework details",
            items: [
              "Page Object Model classes are organized separately from test entry points.",
              "The repository separates base setup, page classes, and TestNG test classes.",
            ],
          },
          {
            title: "Key test scenarios",
            items: [
              "Text boxes, checkboxes, radio buttons, web tables, links, uploads, downloads, and dynamic properties.",
              "Student registration, alerts, frames, widgets, resizing, drag-and-drop, and bookstore interactions.",
            ],
          },
        ],
        technologies: ["Java", "Selenium WebDriver", "TestNG", "Maven", "Page Object Model"],
        githubUrl:
          "https://github.com/xavier552/QA-Automation_practice_final_project/tree/master",
      },
      {
        title: "Appium Mobile Automation",
        overview:
          "An Appium Java project that automates user journeys in the Sauce Labs Sample Android app. The repository contains a TestNG test class and the sample APK.",
        sections: [
          {
            title: "Mobile automation approach",
            items: [
              "An AndroidDriver session is configured for Android with the UiAutomator2 automation engine.",
              "The test code locates controls with accessibility IDs, XPath, and Android UIAutomator selectors.",
            ],
          },
          {
            title: "Automated test scenarios",
            items: [
              "Log in with the sample app's standard user.",
              "Add two products to the cart, complete the checkout flow, and return to the home screen.",
              "Open the app menu and log out.",
            ],
          },
          {
            title: "Framework structure",
            items: [
              "The repository README identifies FirstTest.java as the TestNG test class.",
              "Maven manages the project dependencies, and the sample Android APK is included in the repository.",
            ],
          },
        ],
        technologies: [
          "Java",
          "Appium 2",
          "Appium Java Client",
          "AndroidDriver",
          "UiAutomator2",
          "TestNG",
          "Maven",
        ],
        githubUrl: "https://github.com/xavier552/Appium_Java_Automation_-SwagLabsapk",
      },
    ],
  },
  api: {
    pageTitle: "API Testing – Inside My QA Lab",
    intro:
      "Postman REST API practice documented in the linked repository, including request collections and response checks.",
    projects: [
      {
        title: "Postman REST API Testing",
        overview:
          "A Postman practice repository with a JSONPlaceholder CRUD collection, request documentation, scripts, and notes for variables, environments, and collection runs.",
        sections: [
          {
            title: "Collections and scenarios",
            items: [
              "GET, POST, PUT, PATCH, and DELETE request practice.",
              "CRUD request examples are collected in a Postman collection for JSONPlaceholder.",
              "The repository documents collection, global, and environment variables, plus data-driven runs.",
            ],
          },
          {
            title: "Validation approach",
            items: [
              "Documented checks include status codes, response-body values, headers, response time, and JSON schema.",
              "The README lists status-code cases including 200, 201, 400, 401, 404, and 500.",
            ],
          },
          {
            title: "Automation notes",
            items: [
              "Repository documentation covers Postman collection runs and the Newman command-line runner.",
            ],
          },
        ],
        technologies: ["Postman", "Newman", "REST APIs", "JSON", "Environment variables"],
        githubUrl: "https://github.com/xavier552/POSTMAN_REST-APIs",
      },
    ],
  },
  performance: {
    pageTitle: "Performance Testing – Inside My QA Lab",
    intro:
      "A dedicated place for performance-testing work. No public project repository or results are available to feature yet.",
    projects: [],
    comingSoonMessage: "Performance testing projects and verified results are coming soon.",
  },
  sql: {
    pageTitle: "SQL / Database Testing – Inside My QA Lab",
    intro:
      "A showcase of the SQL practice repository currently available. Its documentation describes query work rather than dedicated database-test results.",
    projects: [
      {
        title: "SQL Query Practice",
        overview:
          "A SQL learning repository whose README organizes practice around query basics, joins, aggregations, subqueries, and DDL/DML operations.",
        sections: [
          {
            title: "Query coverage",
            items: [
              "SELECT queries with filtering, ordering, limits, and distinct values.",
              "String and numeric functions, including examples such as UPPER, LOWER, ROUND, and MOD.",
              "INNER, LEFT, RIGHT, FULL OUTER, SELF, and CROSS JOIN topics.",
            ],
          },
          {
            title: "Relational data work",
            items: [
              "Aggregations with GROUP BY, HAVING, COUNT, SUM, AVG, MIN, and MAX.",
              "Nested and correlated subqueries, plus documented DDL and DML topics.",
              "Dedicated database-validation scenarios and pass/fail results are not listed in the repository documentation.",
            ],
          },
        ],
        technologies: ["SQL", "T-SQL", "Relational queries"],
        githubUrl: "https://github.com/xavier552/Sql_Full_query-",
      },
    ],
  },
} satisfies Record<ProjectShowcaseKey, ProjectShowcase>;

const isProjectShowcaseKey = (category: string): category is ProjectShowcaseKey =>
  Object.prototype.hasOwnProperty.call(projectShowcases, category);

export const getProjectShowcase = (category: string): ProjectShowcase | undefined =>
  isProjectShowcaseKey(category) ? projectShowcases[category] : undefined;
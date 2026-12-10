---
title: Documenting GraphQL APIs
sidebar_label: Documenting GraphQL
description: My notes on GraphQL for technical writers — what it is, how it differs from REST, how to read a query, and how to document a GraphQL API.
sidebar_custom_props:
  card_icon: img/icons/api-code.svg
  card_icon_invert_dark: true
keywords:
  - GraphQL
  - API documentation
  - REST
  - schema
  - introspection
---

GraphQL is a query language for APIs. Instead of calling a different URL for each resource, the client sends one request to one endpoint and lists exactly the fields it wants back.

Most of my API docs experience is with REST and OpenAPI, like the Synonyms API in my portfolio. GraphQL docs work differently, so these are my notes on how GraphQL works and what changes for the writer.

## What GraphQL is

A GraphQL request is a query that looks like the shape of the data you want. The response is JSON with the same shape. The examples on this page use the API of a simple to-do list app, with tasks that belong to projects. For example, this query asks for one task and only two of its fields:

```graphql title="Query"
query {
  task(id: "42") {
    title
    status
  }
}
```

The response contains those two fields and nothing else:

```json title="Response"
{
  "data": {
    "task": {
      "title": "Write the release notes",
      "status": "IN_PROGRESS"
    }
  }
}
```

The API publishes a *schema* that defines every type, field, and operation it supports. The server checks each query against the schema before it runs the query.

## How GraphQL differs from REST

The biggest differences for a writer are in how readers find operations, how errors look, and where the reference docs come from:

| Topic | REST | GraphQL |
|---|---|---|
| Endpoints | One URL for each resource, such as `/tasks` and `/tasks/{id}` | Usually one URL, such as `/graphql` |
| Choosing data | The server decides which fields each endpoint returns | The client lists the fields it needs in the query |
| Related data | Only what each endpoint returns, so related data takes either a second request or an endpoint built to combine them | One query that follows the relationships, such as a project with its tasks |
| Reading and writing | HTTP methods: `GET`, `POST`, `PUT`, `DELETE` | Operation types: `query` to read, `mutation` to write |
| Versioning | Often a new version in the URL, such as `/v2` | Usually one evolving schema, with old fields marked as deprecated |
| Errors | HTTP status codes, such as `404` or `422` | Often HTTP `200`, with an `errors` array in the response |
| Source of the reference docs | An OpenAPI description | The schema itself |

Some REST APIs do return related data in one request, because their designers built the endpoint that way. For example, GitLab's [List project issues](https://docs.gitlab.com/api/issues/#list-project-issues) endpoint, `GET /projects/:id/issues`, embeds the author, assignees, and milestone of each issue as full objects. Here's one issue from a response, shortened:

```json title="GET /projects/7/issues (shortened)"
[
  {
    "id": 76,
    "title": "Write the release notes",
    "state": "opened",
    "author": {
      "id": 1,
      "username": "anna",
      "name": "Anna"
    },
    "milestone": {
      "id": 12,
      "title": "v1.0",
      "due_date": "2026-12-15"
    }
  }
]
```

The client gets the issues and their related objects in one request, but it gets the shape the endpoint defines. In GraphQL, the client chooses which related objects and fields to get in each query.

## Key concepts

GraphQL docs and schemas use these terms:

- **Schema** — the contract of the API: every type, field, and operation, written in the schema definition language (SDL).
- **Types and fields** — an object type, such as `Task`, has fields, such as `title`. Each field has its own type, such as `String` or another object type, such as `Project`.
- **Enum** — a type with a fixed list of values, such as `TaskStatus` with `TODO`, `IN_PROGRESS`, and `DONE`.
- **Query** — an operation that reads data, like `GET` in REST.
- **Mutation** — an operation that changes data, like `POST`, `PUT`, or `DELETE` in REST.
- **Subscription** — an operation that keeps a connection open and sends data to the client when something changes.
- **Arguments and variables** — arguments filter or identify data, such as `id: "42"`. Variables pass argument values separately from the query, so the client can reuse one query with different values.
- **Resolver** — the server code that fetches the data for a field. Readers don't see resolvers, but they explain why some fields are slower than others.
- **Introspection** — built-in fields, such as `__schema` and `__type`, that return the schema itself. Tools query them to build reference docs and autocomplete.

## How to read a query

This query gets a project and the tasks in it that aren't started yet. In REST, you get both in one request only if the API has an endpoint that returns them together, such as a project with its tasks embedded. Otherwise, it takes two requests. In GraphQL, the client combines them in one query and passes the project ID as a variable:

```graphql title="Query"
query ProjectTasks($projectId: ID!, $first: Int = 10) {
  project(id: $projectId) {
    name
    tasks(status: TODO, first: $first) {
      edges {
        node {
          id
          title
          dueDate
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
}
```

The client sends the variable values in a separate JSON object:

```json title="Variables"
{
  "projectId": "7"
}
```

Here's how to read the query, line by line:

- **`query ProjectTasks`** — the operation type and a name that you choose. The name shows up in logs and makes errors easier to trace.
- **`($projectId: ID!, $first: Int = 10)`** — the variables:
  - **`$projectId`** — the ID of the project. The `!` makes it required.
  - **`$first`** — the page size, the maximum number of tasks to return. Its default value is `10`. The client didn't send `first` in the variables, so the query returns up to 10 tasks.
- **`project(id: $projectId)`** — the field to query, with its argument.
- **`tasks(status: TODO, first: $first)`** — a field inside the project, with its own arguments:
  - **`status: TODO`** — returns only the tasks that aren't started. `TODO` is an enum value, so it has no quotes.
  - **`first: $first`** — passes the value of the `$first` variable to the `first` argument. They share a name by convention only: the schema defines `first`, and the query author can name the variable anything.
- **`edges`** and **`node`** — the connection pattern for pagination. Each `node` is one task. This pattern comes from the Relay specification. It's common but optional, and some APIs return a plain list with `limit` and `offset` arguments instead.

  :::note[Why edges and nodes]

  GraphQL takes its name from graphs: nodes are things (tasks, projects), and edges are the lines between them. An edge from the project to a task is the "task belongs to project" connection, so data about that connection lives on the edge.

  :::

- **`pageInfo`** — tells the client whether there are more results. To get the next page, the client declares a `$cursor: String` variable, sends the `endCursor` value in it, and adds an `after` argument, such as `tasks(status: TODO, first: $first, after: $cursor)`.

The response follows the same shape. The second task has no due date, so its `dueDate` is `null`:

```json title="Response"
{
  "data": {
    "project": {
      "name": "Website launch",
      "tasks": {
        "edges": [
          {
            "node": {
              "id": "42",
              "title": "Write the release notes",
              "dueDate": "2026-12-15"
            }
          },
          {
            "node": {
              "id": "43",
              "title": "Update the screenshots",
              "dueDate": null
            }
          }
        ],
        "pageInfo": {
          "hasNextPage": false,
          "endCursor": "YXJyYXljb25uZWN0aW9uOjE="
        }
      }
    }
  }
}
```

A mutation reads the same way. This one marks a task as done and asks for the fields it changed:

```graphql title="Mutation"
mutation CompleteTask($id: ID!) {
  completeTask(id: $id) {
    task {
      id
      status
    }
  }
}
```

The response confirms the new status:

```json title="Response"
{
  "data": {
    "completeTask": {
      "task": {
        "id": "42",
        "status": "DONE"
      }
    }
  }
}
```

## How to document a GraphQL API

GraphQL docs have the same two parts as REST docs: a reference that describes every type and operation, and guides that explain how to use them. What changes is where the reference comes from and which guides readers need most.

### Write descriptions in the schema

In GraphQL, the reference docs start in the schema. Every type, field, argument, and enum value can have a description, written as a string in quotes before the definition. Longer descriptions use triple quotes:

```graphql title="schema.graphql"
"""
A to-do item in a project.
"""
type Task {
  "The ID of the task."
  id: ID!

  "What needs to be done."
  title: String!

  "Whether the task is done."
  done: Boolean! @deprecated(reason: "Use `status` instead.")

  "Where the task is in its workflow."
  status: TaskStatus!

  "The date when the task is due, or `null` if the task has no due date."
  dueDate: Date

  "The project that the task belongs to."
  project: Project!
}

"The stages of a task."
enum TaskStatus {
  "Not started."
  TODO

  "Started but not finished."
  IN_PROGRESS

  "Finished."
  DONE
}

"A calendar date in `YYYY-MM-DD` format, such as `2026-12-15`."
scalar Date
```

Descriptions can contain Markdown. A few things in this schema are there for the docs:

- **`@deprecated`** — marks a field that still works but is scheduled for removal. Here, `done` could only say yes or no, so `status` replaced it. Reference tools show the reason, so it should always name the replacement.
- **`dueDate`** — has no `!`, so it can be `null`. The description says what `null` means, because the type alone can't.
- **Enum values** — each one has its own description, so readers know when a task moves from one status to the next.
- **`scalar Date`** — GraphQL has no built-in date type, so the schema defines its own scalar. The type name doesn't say which format the API expects, so the description must.

This means writers work in the schema file, next to engineers. A field without a description is a field without docs.

### Generate the reference

Reference tools read the schema, either from the SDL file or through introspection, and build a page or a panel for each type and operation. It's the same idea as generating a REST reference from an OpenAPI description: writers don't edit the generated pages by hand, they fix the descriptions in the source.

### Write the guides the reference can't

The schema says what each field is, but not how to use the API. These are the guides that GraphQL readers need and the schema can't provide:

- **Authentication** — how to get a token and send it with each request.
- **Pagination** — how cursors work and how to request the next page.
- **Errors** — what the `errors` array looks like, and which errors come back with HTTP `200`.
- **Rate limits and query complexity** — many GraphQL APIs limit how deep or expensive a query can be, not only how many requests a client sends.
- **Common workflows** — jobs that take several queries and mutations in a row, like setting up a new project with its first tasks.

### Show real examples

Every operation in the docs needs a working example: the query, the variables, and the response. A schema shows what's possible, but readers learn GraphQL by copying a query that works and changing it.

## Tools

These are tools for exploring and documenting GraphQL APIs:

- **GraphiQL** — an in-browser editor where you write queries, with autocomplete and a docs panel built from introspection.
- **Apollo Sandbox** — a hosted query editor from Apollo, similar to GraphiQL.
- **GraphQL Voyager** — draws the schema as a graph of types, which helps with learning a large schema.
- **SpectaQL** — generates a static reference site from a schema.
- **GraphQL-Markdown** — generates Markdown reference pages from a schema, with a plugin for Docusaurus, the framework this site runs on.

## Caveats

These are the GraphQL traps that matter most to writers:

- **No list of endpoints** — REST docs can hang their navigation on endpoints. In GraphQL, everything goes through one URL, so you organize the docs by task or by type instead.
- **Fields are nullable by default** — a field without `!` can return `null`. The docs should say when and why, because readers can't tell from the type alone.
- **HTTP `200` doesn't mean success** — a response can have both `data` and `errors`. Examples should show partial failures, not only the happy path. Depending on the server, a request that fails before the query runs, such as one with a syntax error, can still return a `4xx` code.
- **Introspection may be turned off** — many APIs turn off introspection in production for security. Then tools can't read the live schema, and the docs must come from the SDL file.

## Learn more

For the full language and best practices, see:

- [Learn GraphQL](https://graphql.org/learn/) on the GraphQL site
- [GraphQL specification](https://spec.graphql.org/)
- [GraphQL-Markdown](https://graphql-markdown.dev/) for Docusaurus

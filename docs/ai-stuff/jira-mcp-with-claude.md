---
title: Manage Jira tasks with Claude
sidebar_label: Jira with Claude
description: Connect Claude to Jira with the Atlassian MCP server, see what Claude can and can't do in Jira, and link GitHub work to Jira issues.
sidebar_custom_props:
  card_icon: img/icons/ai-head.svg
  card_icon_invert_dark: true
---

:::info[In the works]

I'm still setting up and testing this connection, so this page will change as I learn more.

:::

I track the work on this site in Jira, and I connected Claude to it with the Atlassian MCP server. Now I can ask Claude about my tasks, create new ones, and update them without leaving the window where I edit the site. This page explains how the connection works, what Claude can and can't do in Jira, and how to link GitHub branches and pull requests to Jira issues.

## What the Atlassian MCP server is

The Model Context Protocol (MCP) is a standard way to give an AI model tools. An MCP server is a service that offers those tools, and the model calls them when it needs data or wants to take an action. The Atlassian MCP server gives Claude tools for Jira, Confluence, and other Atlassian products.

The server has three layers of tools:

- **Primary tools** — common operations that Claude can call directly, such as searching issues with JQL, reading an issue, and creating an issue.
- **Discover** — a search tool that finds less common operations by description, for example, "add a web link to a Jira issue."
- **Execute tools** — run the operations that discover finds. There's one tool per risk level: read, write, and destructive. A delete counts as destructive.

Claude acts as you, so it can only see and change what your Atlassian account can see and change.

## Connect Claude to Jira

To connect Claude to your Jira site, follow these steps:

1. In the Claude app, add the Atlassian connector.
2. Sign in with your Atlassian account.
3. On the access request page, select your site and check the permissions. By default, Claude gets **Read**, **Write**, and **Search** access.
4. Click **Accept**.
5. Check the connection with a first prompt, for example, "Can you see my tasks in Jira?"

![Atlassian access request page where Claude asks for access to the ai-augmented-tech-writer site, with the Read, Write, and Search permissions selected and an Accept button](/img/docs/jira-mcp/atlassian-consent-screen.png#width-80-border)

If the connection works, Claude finds your site and lists the issues assigned to you. For my site, it found 11 open issues in my personal space.

## What Claude can and can't do in Jira

I checked these lists against the operations that the Atlassian MCP server offers, not against general knowledge. The server can add operations later, so the "can't" list might get shorter.

Claude can do these things in Jira:

| Task | Example prompt |
|---|---|
| Search issues with JQL | "Show my open tasks, newest first." |
| Read an issue, including its description and comments | "What's in TC-15?" |
| Create an issue | "Create a task for writing about Atlassian MCP." |
| Edit fields, such as the assignee, labels, or parent epic | "Assign TC-25 to me and add the label `AI`." |
| Move an issue through the workflow | "Move TC-24 to In Progress." |
| Add a comment | "Add a comment to TC-24 that the branch is renamed." |
| Link two issues | "Link TC-25 to TC-24 as related." |
| Add a web link to any URL | "Add a link to my GitHub branch on TC-24." |

Jira now calls projects *spaces*, so most of these settings are under **Space settings**. Claude can't do these things, so I do them myself in Jira:

| Task | Where to do it in Jira |
|---|---|
| Change the space key, such as KAN to TC | **Space settings** > **Details** |
| Set the default assignee for new work items | **Space settings** > **Details** |
| Change the icon of a work type, such as Feature | **Space settings** > **Work types** |
| Create an automation rule | **Space settings** > **Automation** |
| Install apps, such as GitHub for Atlassian | **Apps** > **Explore more apps** |

When you change the space key, Jira keeps the old key under **Previous space keys**, so links with the old key still work.

![Jira Space settings Details page for the I manage myself space, with the space key TC, the previous space key KAN, and the default assignee set to Space owner](/img/docs/jira-mcp/space-settings-details.png#width-80-border)

The pattern is that Claude works with the **content** of a space, such as issues, comments, and links. It can't change the **configuration** of the space or the site.

## Link GitHub work to Jira issues

The GitHub for Atlassian app connects a GitHub repository to Jira. After you install it, you don't add a branch to a Jira issue. Instead, you put the issue key in your Git work, and Jira finds it there.

Jira looks for issue keys in these places:

| Where | Example | Result in Jira |
|---|---|---|
| Branch name | `TC-24-connect-jira` | The branch appears on TC-24. |
| Commit message | `TC-24 Add Jira notes` | The commit appears on TC-24. |
| Pull request title | `TC-24 TC-25 Connect Jira MCP` | The pull request appears on both issues. |

The links appear in the **Development** panel of the issue. Keep these rules in mind:

- **Use the exact key** — write `TC-24` in uppercase with a hyphen. Jira doesn't match `tc24` or `TC 24`.
- **Push your work** — Jira only sees branches and commits that are on GitHub, not local ones.
- **Expect no history** — commits from before you installed the app, or without a key, don't get linked.
- **Use the current key** — if you change the space key, new branches and commits need the new key.

A web link is a quick alternative. Claude can add a link to a branch's GitHub URL on any issue, even one whose key isn't in the branch name. But a web link is a fixed URL. It doesn't show commits or pull requests, and it breaks if you rename the branch.

## Prompts I use

These are the prompts I use most:

- **"Add this task to an existing epic."** — Claude reads my epics, suggests the one that fits as the parent issue, and sets it when I agree.
- **"Change the status of TC-24 to In Progress and the priority to High."** — Claude updates the status, priority, and other fields in one request.
- **"What tasks do I have for the epic Job applications?"** — Claude lists the issues under that epic with their status.

---
title: "I connected Claude to Jira to manage my website tasks"
description: How I connected Claude to Jira with the Atlassian MCP server, what Claude can do with my tasks, and what I still do in Jira myself.
authors: [annako]
tags: [ai, jira]
draft: true
---

I plan the work on this site in Jira: blog ideas, docs pages, translations, and job applications. I edit the site with Claude Code. Now the two are connected, so I can ask Claude about my tasks and create new ones from the same window where I write.

<!-- truncate -->

## Why I wanted my tasks next to my code

Before, I had Jira open in one window and my editor in another. When I finished something, I switched to Jira, found the issue, and moved it. When I got an idea while writing, I either switched again or forgot it.

I wanted one place to plan and do the work. If Claude can see my Jira tasks, I can ask what's next, start on it, and update the task without leaving the conversation.

## Connecting Claude to the Atlassian MCP server

The Model Context Protocol (MCP) is a standard way to give an AI model tools. Atlassian runs an MCP server with tools for Jira and Confluence, so I added the Atlassian connector in the Claude app and signed in with my Atlassian account.

My first prompt was simple: "Can you see my tasks in Jira?" Claude found my site, searched for the issues assigned to me that weren't done, and listed 11 of them, grouped by status. It also noticed that one of them, a conference I wanted to learn from, was three days away.

## Creating tasks from a chat

Reading tasks is useful, but writing them is where the connection saves time. Claude can create tasks, change their status and priority, add them to an epic, add comments, and link them to each other.

Before I asked for anything, I asked Claude what it could actually do through the MCP server. Instead of answering from memory, it searched the server's list of operations and told me which of my requests it could handle and which it couldn't. I collected the results in [Manage Jira tasks with Claude](/docs/ai-stuff/jira-mcp-with-claude).

## What I still do in Jira myself

Claude can't change everything. It works with the content of my Jira space, such as issues, comments, and links, but it can't change the space's configuration.

These are the things I do myself in **Space settings**:

- **Space key** — Jira had named my space KAN, after the Kanban template. I changed it to TC, and Jira kept KAN as a previous key, so old links still work.
- **Default assignee** — I'm the only person in the space, so every new task goes to the space owner, which is me.
- **Icons** — I can change the icon of a work type, such as Feature.

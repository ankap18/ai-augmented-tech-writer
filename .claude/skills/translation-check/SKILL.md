---
name: translation-check
description: "Review English source text for problems that make it ambiguous or hard to translate, using the rules on this site's 'Writing for translation' page (docs/tw-stuff/writing-for-translation.md). Use when the user asks to check a page, post, UI strings file, or pasted text before translation or localization, asks whether text is clear or unambiguous, or asks for a pre-translation, global English, or localization-readiness review."
argument-hint: "One or more paths, or pasted text (default: files changed on the current branch)"
user-invocable: true
---

# Check text before translation

Find the sentences and strings in English source text that a translator, a machine translation tool, or an LLM would have to guess about, and suggest a clearer version of each one. The same fixes also make the English clearer.

## Source of the rules

Read `docs/tw-stuff/writing-for-translation.md` first. Its **Quick checklist** and **Guidelines** sections are the source of truth; this skill applies them and doesn't add rules of its own. If the page and this file disagree, follow the page.

The rules fall into these groups:

- **Sentences** — one idea per sentence (about 25 words or fewer), active voice that names the actor, "that" and other relative pronouns kept, every "it" and "this" pointing to one noun.
- **Words** — one term per concept, no noun stacks, no ambiguous -ing words, abbreviations spelled out, no Latin abbreviations or slashes, no idioms, slang, phrasal verbs, humor, or cultural references.
- **Grammar traps** — gendered language and adjectives that describe the reader, "should," "may," and "might," negatives, dangling modifiers, nominalization, the condition after the action.
- **Strings and UI** — sentences built from fragments, optional plurals instead of plural rules, one string reused in different contexts, strings with no context comment, UI labels that don't match the UI.
- **Formatting and locale** — ambiguous dates and number formats, fixed widths that can't grow, text in images, "click here" links, hard-coded word order.
- **Diagrams** — labels used as Mermaid node IDs, abbreviations or jokes in labels, diagrams with no text description.
- **Markup and code** — tags that split a sentence, commands, file names, and values that aren't in code format.

## What Vale already checks

This repo runs Vale with the Google style. Vale already flags Latin abbreviations, optional plurals in parentheses, some date formats, and some wordy phrases. Don't repeat those findings unless the user asks for a complete list. Spend the review on what needs judgment: unclear actors, pronouns, terms, word order, strings, and context.

## What to skip

- Code blocks, unless the file is a UI strings file or the code builds user-facing text (string concatenation, plurals, placeholders).
- Front matter, except `title` and `description`, which readers see.
- Text that shows a mistake on purpose, such as the **Before:** paragraphs in `:::example` boxes.
- Quotations and names of products, people, and organizations.

## Procedure

1. **Find the text.** Use what the user gives: file paths or pasted text. If they give nothing, check the Markdown files changed on the current branch:

   ```bash
   git diff --name-only main...HEAD -- '*.md' '*.mdx'
   git status --short
   ```

   If more than five files changed, list them and ask which to check.
2. **Read the rules page** (`docs/tw-stuff/writing-for-translation.md`) and then each file to check, in full.
3. **Review each sentence and string** against the rules. Flag only real problems: something a translator would have to guess about or that two translators could translate differently. Don't flag a sentence only because a rule's keyword appears in it.
4. **Report the findings** in chat, grouped by file, in this format:

   ```md
   ### docs/example.md

   **Line 12 — Active voice**
   "The account is locked and must be unlocked."
   Suggested: "The system locks the account. To unlock the account, contact your administrator."
   Why: it doesn't say who unlocks the account, so each translator has to guess.
   ```

   - Quote the original text exactly, and give the line number.
   - Name the rule as the page names it.
   - Keep each "Why" to one sentence. Where it helps, say what goes wrong in Ukrainian, Spanish, or German, the languages the page uses for examples.
   - Order findings by line. End with a one-line summary: how many findings, and in which groups.
   - If a file has no findings, say so in one line.
5. **Fix only on request.** Don't edit any file unless the user asks. When they ask, apply the suggested versions they approve, keep the rest of the text as it is, and run Vale on the changed files:

   ```bash
   vale <file>
   ```

6. Don't commit or push unless the user asks.

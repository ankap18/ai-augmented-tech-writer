---
title: Writing for translation
sidebar_label: Writing for translation
description: My notes on writing English source docs that translate well, with before-and-after examples for sentences, words, UI strings, locale formats, diagrams, and code, plus tips for AI translation.
sidebar_custom_props:
  card_icon: img/icons/languages.svg
  card_icon_invert_dark: true
keywords:
  - writing for translation
  - localization
  - global English
  - machine translation
  - translation memory
  - AI translation
---

These are my notes on writing unambiguous content. The rules prepare your text for translation, but they also make it clearer and easier to follow in English.

A sentence that an English reader understands from context can have two meanings for a translator, and a string that is glued together in code can be impossible to translate correctly at all. When I translate docs into Ukrainian, most of the problems I meet start in the English source.

Every guideline has a before-and-after example and a short reason. The examples show what happens to English text in Ukrainian, Spanish, and German, three languages that handle gender, word order, and plurals differently from English. I collected some of these problems while [translating Diátaxis with AI](/blog/2026/11/03/translate-diataxis-with-ai).

## Why it matters

Text that is written for translation saves money and time for everyone after the writer:

- **Cost** — translation is usually paid per word. Every unclear sentence also adds a question from the translator and a round of review.
- **Quality** — a translator who has to guess the meaning sometimes guesses wrong, and the reader of the translation never sees the original.
- **Machine translation (MT)** — short, plain sentences give much better MT output, so less post-editing is needed.
- **AI translation** — large language models (LLMs) don't ask questions about unclear text. They fill the gaps with guesses, and sometimes they make up words. The less the source leaves to guess, the fewer mistakes a reviewer has to find.
- **Translation memory (TM)** — translation tools reuse sentences that were translated before. If you write the same thing the same way every time, the tool reuses the translation for free.
- **Consistency** — one term for one concept in English becomes one term in every language.

## Quick checklist

Before you hand off text for translation, check that:

- Each sentence has one idea and about 25 words or fewer.
- Sentences are in the active voice and name who does what.
- Every "it," "this," and "that" points to one clear noun.
- Each concept has one term, and the term is in the glossary.
- Abbreviations are spelled out on first use, and the text has no Latin abbreviations or slashes.
- The text has no idioms, slang, phrasal verbs, humor, or cultural references.
- Instructions say clearly whether a step is required or optional.
- UI strings are whole sentences with named placeholders, not fragments joined in code.
- Plural strings use plural rules, not optional plurals in parentheses.
- Each string has a comment that explains its context.
- Dates, numbers, and units are unambiguous, and layouts leave room for longer text.
- Diagrams and screenshots keep their text outside the image.
- Commands, code, and product names are marked as not translatable.

## Guidelines

The guidelines are grouped by where the problem shows up: in sentences, in word choice, in grammar, in UI strings, in formats, in diagrams, and in markup.

### Sentences

Short, complete sentences are the easiest for both people and MT to translate.

**One idea per sentence.** Split long sentences, and keep sentences to about 25 words.

:::example

**Before:** "After the installation finishes, which can take several minutes depending on your connection, restart the service, unless you use the desktop app, in which case it restarts on its own."

**After:** "The installation can take several minutes. When the installation finishes, restart the service. If you use the desktop app, you don't need to restart the service. The desktop app restarts the service automatically."

Each clause in a long sentence is a chance to attach a phrase to the wrong noun.

:::

**Use the active voice.** Say who does the action.

:::example

**Before:** "After three failed sign-in attempts, the account is locked and must be unlocked before it can be used again."

**After:** "After three failed sign-in attempts, the system locks the account. To unlock the account, contact your administrator."

The "before" version doesn't say who unlocks the account: the reader, an administrator, or the system after a timeout. Each translator either keeps the gap or guesses the actor. If the Ukrainian, Spanish, and German translators guess differently, readers in each language get different instructions.

:::

**Keep "that" and other relative pronouns.** English often drops them, but they show where a clause starts.

:::example

**Before:** "Make sure the file you downloaded is the one the installer needs."

**After:** "Make sure that the file that you downloaded is the file that the installer needs."

The "after" version is longer, but readers and MT tools don't have to work out where each clause starts and ends.

:::

**Make every pronoun point to one noun.** If "it" or "this" can refer to more than one thing, repeat the noun.

:::example

**Before:** "Link the reference from the tutorial so that it stays short."

**After:** "Link the reference from the tutorial so that the tutorial stays short."

Ukrainian nouns have grammatical gender, so the translator has to choose "він" for the reference (довідник) or "вона" for the tutorial (навчальна інструкція). German has the same problem: "sie" for die Referenz or "es" for das Tutorial. A wrong guess changes the meaning.

:::

### Words

Translators look up words in a glossary and in a dictionary. Choose words that are in both.

**Use one term for one concept.** Don't switch terms to avoid repetition.

:::example

**Before:** "Open the dashboard. In the console, select **Users**. The control panel shows the list of users."

**After:** "Open the dashboard. On the dashboard, select **Users**. The dashboard shows the list of users."

A translator assumes that three different words mean three different things, and translates them that way.

:::

**Break up noun stacks.** Add prepositions to show how the nouns relate.

:::example

**Before:** "Change the database connection pool timeout setting value."

**After:** "Change the timeout value for the database connection pool."

In a noun stack, the translator can't tell which noun describes which. Spanish reverses the order and links the nouns with "de": "el valor del tiempo de espera del grupo de conexiones de la base de datos." Ukrainian also reverses the order and gives each noun a case ending. German can build one long compound, but only if the translator knows which nouns belong together.

:::

**Avoid ambiguous -ing words.** An -ing word can be an adjective or an action.

:::example

**Before:** "Running applications can slow down the update."

**After:** "Applications that are running can slow down the update."

The "before" version can mean "applications that are running" or "the act of running applications." The translator has to pick one.

:::

**Spell out abbreviations.** Define each abbreviation on first use, or don't use it.

:::example

**Before:** "Set the TTL in the CM."

**After:** "Set the time to live (TTL) in the configuration manager."

A translator might not know your abbreviations, and they're hard to search for.

:::

**Avoid Latin abbreviations and slashes.** Write out the words.

:::example

**Before:** "Use a supported format, e.g. PNG/JPG, and enter a name and/or description."

**After:** "Use a supported format, such as PNG or JPG. Enter a name, a description, or both."

"E.g." and "i.e." are often confused, and a slash can mean "and," "or," or "per."

:::

Idioms and humor are rare in reference docs and procedures, but they show up in blog posts, release notes, and UI messages.

**Avoid idioms, slang, phrasal verbs, and metaphors.** Use the plain verb.

:::example

**Before:** "Click the button to kick off the setup. It's a piece of cake."

**After:** "Click **Start** to begin the installation."

"Kick off" and "piece of cake" make no sense when translated word for word. Also, "setup" (noun) and "set up" (verb) are easy for MT to confuse.

:::

**Leave out humor and cultural references.** They rarely work in another culture, and translating them takes extra time.

:::example

**Before:** "Deploying on a Friday afternoon? Bold move. Hit it out of the park with these tips."

**After:** "Before you deploy, check these items."

Jokes and sports metaphors depend on one culture, and the translator has to replace them with something that works in theirs.

:::

### Grammar traps

Some grammar choices look harmless in English but force the translator to guess.

**Avoid gendered language.** Ukrainian marks gender in verbs, adjectives, and pronouns, so a gendered English sentence becomes gendered everywhere.

:::example

**Before:** "When a user saves his changes, he sees a confirmation."

**After:** "When you save your changes, you see a confirmation."

Writing to "you" avoids gender in English. In Ukrainian, the polite "ви" form also doesn't mark gender. Adjectives that describe the reader are still a trap: in Spanish, "Are you sure?" becomes "¿Está seguro?" or "¿Está segura?" "Do you want to continue?" works in every language.

:::

**Say clearly whether something is required.** "Should," "may," and "might" each have several meanings.

:::example

**Before:** "You should restart the server. The change may not apply until then."

**After:** "Restart the server. The change applies only after a restart."

"Should" can mean "must" or "we recommend." "May" can mean "is allowed to" or "possibly." The translator has to choose between "треба," "слід," "можна," and "можливо."

:::

**Avoid negatives and double negatives.** State what to do.

:::example

**Before:** "Don't forget to not turn off logging."

**After:** "Keep logging turned on."

Every extra negative makes the sentence harder to parse. Ukrainian uses double negatives where English uses single ones ("ніхто не знає"), so negatives are easy to get wrong.

:::

**Avoid dangling modifiers.** Make sure that the subject of the sentence is the one who acts.

:::example

**Before:** "After installing the tool, the configuration file appears in your home folder."

**After:** "After you install the tool, the configuration file appears in your home folder."

In the "before" version, the configuration file seems to install the tool. Many languages need an explicit subject here.

:::

**Use verbs, not nouns made from verbs.** This habit is called nominalization.

:::example

**Before:** "Perform the installation of the package."

**After:** "Install the package."

These phrases are longer and add words that the translator has to fit into the sentence.

:::

**Put the condition first.** Readers learn when to act before they act.

:::example

**Before:** "Select **Delete** if you want to remove the file permanently."

**After:** "If you want to remove the file permanently, select **Delete**."

A reader who acts as soon as they read "Select **Delete**" can lose data. The order also stays the same in most translations.

:::

### Strings and UI

UI strings cause the hardest translation problems, because the translator often sees each string alone, without the screen.

**Don't build sentences from fragments.** Give the translator a whole sentence with named placeholders.

:::example

**Before:**

```js
const message = "Saved " + saved + " of " + total + " files";
```

**After:**

```js
// Status message after a bulk save. saved and total are numbers.
const message = t("bulk_save_status", {saved, total});
// en: "Saved {saved} of {total} files."
```

Fragments are translated separately, so the translator can't change the word order, and the grammar can't agree across the pieces.

:::

**Use plural rules, not optional plurals in parentheses.** English has two plural forms, but Ukrainian has more.

:::example

**Before:**

```js
const message = "You have " + count + " file(s)";
```

**After:**

```text
en: {count, plural, one {You have # file} other {You have # files}}
uk: {count, plural, one {У вас # файл} few {У вас # файли} many {У вас # файлів} other {У вас # файлів}}
```

German has the same two forms as English: 1 Datei, 2 Dateien. In Ukrainian, the word for "file" changes with the number: 1 файл, 2 файли, 5 файлів. ICU message syntax lets each language define its own plural forms, so one source string works for all of them. Every message also needs an `other` form as a fallback.

:::

**Don't reuse one string in different contexts.** The same English word can need different translations.

:::example

**Before:** "Open" is one string, used both for a button and for a status.

**After:** `button_open` ("Open," an action) and `status_open` ("Open," a state) are two separate strings.

In Ukrainian, the button is "Відкрити" (a verb), and the status is "Відкрито" or "Відкритий" (an adjective that agrees with the noun). German uses "Öffnen" and "Geöffnet." In Spanish, the status also agrees with the noun: "Abierto" for an archivo, "Abierta" for a ventana.

:::

**Give translators context in comments.** Say where the string appears, what the placeholders are, and how long the text can be.

:::example

**Before:**

```json
{ "update_by": "{user} updated the page" }
```

**After:**

```json
{
  "update_by": {
    "message": "{user} updated the page",
    "description": "Activity feed entry. {user} is a person's display name. Max 60 characters."
  }
}
```

In Ukrainian, the past-tense verb has a gender: "оновив" or "оновила." The comment tells the translator that "user" is a person, so they can ask for a gender-neutral wording or a gender parameter.

:::

**Write UI labels exactly as they appear in the UI.** Use the same capitalization, and make labels bold.

:::example

**Before:** "Click on save and go to the general settings."

**After:** "Click **Save**, and then go to **Settings** > **General**."

The translator can match a bold, exact label with the translated UI. A lowercase "save" looks like an ordinary verb.

:::

### Formatting and locale

Dates, numbers, and layouts change from one locale to another.

**Write dates, numbers, and units unambiguously.** Spell out the month, and use the units of the audience.

:::example

**Before:** "The offer ends on 03/11/2026. The file can be up to 1,500.5 KB."

**After:** "The offer ends on November 3, 2026. The file can be up to 1.5 MB."

"03/11" is March 11 in the US, but November 3 in Ukraine, Spain, and Germany. These languages also use a comma as the decimal separator. German writes "1.500,5" and Ukrainian writes "1 500,5," so the separators in "1,500.5" are confusing.

:::

**Leave room for longer text.** Translations are often 30% or more longer than English.

:::example

**Before:**

```css
.button { width: 80px; }
```

**After:**

```css
.button { min-width: 80px; padding: 0 1rem; }
```

"Save" fits in 80 pixels, but "Speichern," "Guardar," and "Зберегти" might not. A minimum width lets the button grow.

:::

**Keep text out of images.** Put the explanation in the text, and add alt text.

:::example

**Before:** A screenshot with the instructions written on it next to red arrows.

**After:** A screenshot with numbered markers, and the steps for each number written in the doc as a list.

Text in an image can't be extracted for translation. Someone has to recreate the image for every language.

:::

**Write descriptive link text, and keep anchors stable.** Translated headings change automatic heading IDs.

:::example

**Before:**

```md
To configure the CLI, click [here](#configure-the-cli).
```

**After:**

```md
For instructions, see [Configure the CLI](#configure-the-cli).

## Configure the CLI {#configure-the-cli}
```

"Here" gives the translator nothing to work with. An explicit heading ID keeps the link working after the heading is translated.

:::

**Don't hard-code word order.** Let each language place the parts of a phrase.

:::example

**Before:**

```js
const label = userName + "'s " + itemType;
```

**After:**

```js
// Label for an item that belongs to a user. user is a display name.
const label = t("item_owner", {user: userName, item: itemType});
// en: "{user}'s {item}"
```

Spanish and Ukrainian put the owner after the item: `{item} de {user}` and `{item} користувача {user}`. With a single string, the translator can change the order.

:::

### Diagrams

Diagrams are easy to forget in a translation project. Text-based diagrams, such as Mermaid, keep their labels in the source file, so translation tools can extract them.

Follow these rules for diagrams:

- **Write diagrams as text** — use Mermaid or another text format, not a picture with the labels drawn in.
- **Keep node IDs short and in ASCII** — write `A[Install the tool]`, not `InstallTool`. The ID stays the same, and only the label is translated.
- **Use short, complete phrases as labels** — avoid abbreviations, jokes, and emoji.
- **Don't fix the width of boxes** — let the layout grow with longer labels.
- **Describe each diagram in the text** — readers who can't see the diagram, and translators who check it, get the same information.
- **Say whether to translate comments** — Mermaid comments start with `%%`. Readers don't see them, so I tell translators to leave them in English.

:::example

**Before:**

```mermaid
flowchart LR
  InstallCLI --> Cfg[Cfg env vars] --> GoLive[Ship it!]
```

**After:**

```mermaid
flowchart LR
  %% Comments are for writers. Don't translate them.
  A[Install the command-line tool] --> B[Set the environment variables] --> C[Publish the docs]
```

In the "before" diagram, `InstallCLI` is an ID, so translating it breaks the diagram. `Cfg` and `Ship it!` are hard to translate.

:::

The diagram in the "after" example shows three steps in order: install the command-line tool, set the environment variables, and publish the docs.

### Markup and code

Translators work around markup and code, so keep the two clearly apart from the translatable text.

**Keep markup around whole phrases.** Don't split a sentence with tags or code formatting.

:::example

**Before:**

```html
<p>Click <b>Save</b> to <a href="/sync">sync</a> and <i>store</i> your changes.</p>
```

**After:**

```html
<p>Click <b>Save</b>. To learn more, see <a href="/sync">How syncing works</a>.</p>
```

Every tag splits the sentence into segments. Translators often can't move tags, so the sentence can't be reordered.

:::

**Mark what must not be translated.** Use code formatting for commands, file names, and values, and list product names in a do-not-translate list.

:::example

**Before:** "Run vale sync to download the Google style."

**After:** "Run `vale sync` to download the Google style."

Code formatting tells translators and MT tools to leave the command as it is. Without it, "sync" might be translated.

:::

## Before and after

This paragraph combines several of the problems from these notes:

:::example

**Before:** "Once you've set up the CLI (e.g. via Homebrew/winget), the config should get picked up automatically – if it doesn't, it's probably a path issue, so double-check your env vars and kick off the sync again."

**After:** "Install the command-line tool with Homebrew or `winget`. The tool reads the configuration file automatically. If the tool doesn't find the configuration file, check the `VALE_CONFIG_PATH` environment variable. Then run `vale sync` again."

The "after" version replaces a phrasal verb, a Latin abbreviation, a slash, "should," an unclear "it," an abbreviation, and an idiom. It also splits one long sentence into four short ones.

:::

## Translator handoff

Even the best source text needs context. When I hand off text for translation, I include:

- **Glossary** — the approved terms, with a definition and an approved translation for each term.
- **Context notes** — where each string appears, who reads it, and any length limits.
- **Screenshots** — the screens where the strings appear, so translators can see the layout.
- **Do-not-translate list** — product names, feature names, commands, and code.
- **Contact** — the person who answers translators' questions, and how quickly they can expect an answer.

## AI translation

More and more teams translate with LLMs, such as Claude or Gemini, and then have a person review the result. All the guidelines on this page still apply. An LLM doesn't ask questions about an unclear sentence. It picks one meaning and presents it with the same confidence as everything else, so the mistake is easy to miss.

These are my recommendations from [translating Diátaxis with AI](/blog/2026/11/03/translate-diataxis-with-ai):

- **Give the model your glossary and style guide** — without them, the model picks a different term for the same concept from one request to the next.
- **Send whole files or sections, not single strings** — the surrounding text tells the model which meaning of a word you want.
- **Ask the model to explain its choices** — when I ask why it chose a word, it often notices its own mistake.
- **Tell the model what not to change** — list placeholders, markup, code, and product names, and check them after translation.
- **Have a native speaker review the result** — LLMs make mistakes, such as broken grammar or a made-up word.

## Learn more

These style guides cover writing for a global audience in more detail:

- [Write for a global audience](https://developers.google.com/style/translation) in the Google developer documentation style guide
- [Global communications](https://learn.microsoft.com/en-us/style-guide/global-communications/) in the Microsoft Writing Style Guide
- [ASD-STE100 Simplified Technical English](https://www.asd-ste100.org/), a controlled language with a limited vocabulary and strict writing rules

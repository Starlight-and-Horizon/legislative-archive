---
icon: lucide/landmark
tags:
  - guide
---
# Contributing to the Markdown Archives
Contributions to the Archives usually consist of maintaining the archived law itself: when the Halls passes new law or amendments, the existing body of law must be amended. 

## :halls-star: Prerequisites
### :halls-star: Required
- A [:fontawesome-brands-github: GitHub](https://github.com) account
- Knowledge of [:lucide-external-link: basic Markdown syntax](https://www.markdownguide.org/basic-syntax/)
- Knowledge of basic Halls procedures

### :halls-star: Recommended
- Knowledge of the Git version control system
- Knowledge of how to use [:lucide-external-link: admonitions](https://zensical.org/docs/authoring/admonitions/#usage), [:lucide-external-link: data tables](https://zensical.org/docs/authoring/data-tables/#usage), and [:lucide-external-link: content tabs](https://zensical.org/docs/authoring/content-tabs/#group-other-content)

### :halls-star: Editing methods
You can make edits using:

- A local IDE or text editor
    - `git` must be available (or Git must be built into your IDE)
    - `pip` *or* `uv`/`uvx` must be available (or [:lucide-external-link: Zensical Studio](https://zensical.org/studio) for VS Code)
    - `npm` must be available
- Github.com

!!! warning
    Working with Github.com and the web editor will mean you have *no* preview of the Markdown you are writing! GitHub's Markdown preview is inaccurate and does not correctly reflect how your changes will appear on the real site.

## :halls-star: Preparing to make and save changes
Navigate to the Archiver repo, [idinist/archiver](https://github.com/idinist/archiver), and click the **:octicons-repo-forked-24: Fork** button (near the top-right). Click **Create fork** on the new page that comes up.

### :halls-star: Working on the web
If using Github.com, once your fork has been created, you can immediately start making amendments (as described in greater detail later).  Basic guides for the four main actions you can take are given below:

=== "Creating new files"

    - Navigate to the relevant folder
    - Click **Add file** > **Create new file** (in the top-right)
    - Make your changes
    - Click **Commit changes...** (in the top-right) and give a relevant title and description of your changes
    - You must still *contribute* your changes once you have finished editing all the relevant files

=== "Editing existing files"

    - Navigate to the relevant file
    - Click :octicons-pencil-24: (in the top-right)
    - Make your changes
    - Click **Commit changes...** (in the top-right) and give a relevant title and description of your changes
    - You must still *contribute* your changes once you have finished editing all the relevant files

=== "Deleting existing files"

    - Navigate to the relevant file
    - Click :octicons-kebab-horizontal-24: > **Delete file** (in the top-right)
    - Click **Commit changes...** (in the top-right) and give a relevant title and description of your deletion
    - You must still *contribute* your changes once you have finished editing all the relevant files

=== "Contributing your changes"

    - Once you have made all the changes you want, you need to request that they be saved (or "merged") back into the main repository
    - Go to your fork's homepage, and click **:octicons-git-pull-request-24: Contribute** > **Open pull request** (near the centre)
    - Give a relevant title and description of your changes, then click **Create pull request** (in the bottom-right)
    - A maintainer will then review your changes and approve them, or request any edits as needed!

If you already have a fork, make sure to click **:octicons-sync-24: Sync fork** before making any changes.

### :halls-star: Working locally, with an IDE
This guide section assumes you have `git`, `npm` and a Python package manager installed.

**Clone your archiver fork**
```bash title="Using the command-line"
git clone https://github.com/[your GitHub username here]/archiver.git
```
You can also use your IDE's Git functionality, if available.

**Install Zensical**
=== "with `uvx`"
    No installation required - proceed to the next step!
=== "with `pip`"
    Assuming you have a virtual environment (or `break-system-packages`):
    ```bash
    pip install zensical
    ```

**Install minifiers**

```bash
npm install terser uglifycss -g
```

**Serve the local development website**
=== "Zensical with `uvx`"
    ```bash
    terser override_src/scripts/*.js --compress --mangle > docs/scripts/custom.min.js && \
    uglifycss override_src/stylesheets/zensical_tabulator_slate_link.css > docs/stylesheets/zensical_tabulator_slate_link.css && \
    uvx zensical serve
    ```
=== "Zensical with `pip`"
    ```bash
    terser override_src/scripts/*.js --compress --mangle > docs/scripts/custom.min.js && \
    uglifycss override_src/stylesheets/zensical_tabulator_slate_link.css > docs/stylesheets/zensical_tabulator_slate_link.css && \
    zensical serve
    ```

You can view the development site at `https://localhost:8000`.

You can now start making amendments (as described in greater detail later). Edits to Markdown files and `zensical.toml` are immediately reflected in the development site, while changes to JS and CSS require the minifiers to be re-run.

Commit your changes, push them to your remote fork, and open a pull request back to the main repository once you are done.

## :halls-star: Making changes
### :halls-star: Amending an existing law document
Amending an existing document is really quite trivial as all of the text is there for you already, so this guide will not go into it further, except for the case of repeals:
??? note "How to amend repeals"
    For repeals, one must:
    
    - Update the `Status` row in the Info table to read `:lucide-badge-x: Repealed`
    - Add `status: repealed` (below the `tags` list and directly above `---`)
    - Rewrite the Abstract to be in the past tense
    - Append this notice under the Abstract:
      ```
      !!! failure "Repealed"
          This bill has been repealed by [Repeal: "{BILL NAME}"](./{REPEAL FILE NAME}.md) and its provisions are no longer in effect.
      ```

### :halls-star: Creating a new law document
Creating a new law, on the other hand, is a little more complex.

**Create the Markdown file**

Markdown files for laws are located in `docs/archive/law/[category]`, where `category` is one of the following:

- `statutory`: new regional law
- `statutory/amendment`: amendments to regional law
- `statutory/repeal`: repeals of regional law, *and* repealed regional law
- `constitutional`: amendments to the Constitution
- `decree`: Triune Circle Decrees
- `honorary`: Honorary Titles
- `oom`: Orders of Merit

Files are named using the following standards:

- **Repeals**: *must* be `[original]_repeal.md`
    - e.g. `deputy_repeal.md` is Repeal: "Deputy Ministerial Act", as `deputy.md` is the Deputy Ministerial Act
- **Honorary Titles**: *must* be `[recipient]_[title].md`, unless more than one title is awarded *in one bill*, where `[recipient].md` is used
    - e.g. `foixla_roleplayer.md` is Foixla for Roleplayer Extraordinaire, `lysaris.md` is Lysaris for Luminarch Emerita and Honorary Founder
- **Orders of Merit**: *must* be `[recipient]_[order].md`, unless more than one order is awarded *in one announcement*, where `[recipient].md` is ued
    - e.g. `cessarea_triarchy.md` is Cessarea for Order of the Triarchy, `irenae.md` is Irenae for Order of Lysaris and Order of the Triarchy
- **Other statutory bills, constitutional amendments, and decrees**: Ideally one word, usually the most significant from the law title
    - e.g. `mandate.md` is the Mandate of the Stars Act, `draconian.md` is the Draconian Act
    - Can be two words, if this would convey the bill's purpose more accurately
        - e.g. `penal_procedure.md` is the Penal Procedure Code, as `penal.md` is already taken (the Penal Code), and `procedures.md` refers to the Procedures of the Halls of Solaris Act


**Add the correct template, and fill in the blanks**

There are already templates for most existing proposal types. Use the most appropriate one and edit it as needed, filling in the blanks (represented as `{BLANK}`):
=== "Statutory (New Law)"
    ```
    ---
    icon: lucide/file-text
    tags:
      - archive
      - statutory
    ---
    # {BILL NAME}
    !!! abstract
        A bill that {SUMMARY OF ACTIONS}
    !!! info inline end "Law Info"
        | Field | Value |
        | :---: | :---: |
        | ID | HoS#{ID} |
        | Author | [{AUTHOR NATION NAME}](https://nationstates.net/nation={AUTHOR NATION NAME}) |
        | Date passed | {DATE} |
        | Voting thread | [:lucide-external-link: Link]({VOTING THREAD LINK}) |
        | Status | :lucide-badge-check: In Effect |
    
    ## :halls-star: Preamble
    {PREAMBLE, with line breaks between each line}
    
    ## :halls-star: Article I – {ARTICLE TITLE}
    1. {CLAUSE 1}
    2. {CLAUSE 2, etc.}
    ```

=== "Statutory (Amendment)"
    ```
    ---
    icon: lucide/file-text
    tags:
      - archive
      - statutory
      - amendment
    ---
    # {BILL TITLE}
    !!! abstract
        An amendment that {SUMMARY OF ACTIONS, including amended bills}
    !!! info inline end "Amendment Info"
        | Field | Value |
        | :---: | :---: |
        | ID | HoS#{ID} |
        | Author | [{AUTHOR NATION NAME}](https://nationstates.net/nation={AUTHOR NATION NAME}) |
        | Date passed | {DATE} |
        | Voting thread | [:lucide-external-link: Link]({VOTING THREAD LINK}) |
        | Applies to | [:lucide-link: {AMENDED BILL NAME} (HoS#{ID})](../{FILE NAME OF AMENDED BILL}.md) |

    ## :halls-star: Preamble
    {PREAMBLE, with line breaks between each line}
    
    ## :halls-star: Article I - {ARTICLE NAME}
    1. {CLAUSE 1, shall be replaced with etc.}
    > {NEW CLAUSE, etc.}
    2. {CLAUSE 2}
    ```

=== "Statutory (Repeal)"
    ```
    ---
    icon: lucide/file-text
    tags:
      - archive
      - statutory
      - repeal
    ---
    # Repeal: "{REPEALED BILL TITLE}"
    !!! abstract
        A repeal of [{REPEALED BILL TITLE}](./{REPEALED BILL FILE NAME}.md) due to {SUMMARY OF REASONING}.
    !!! info inline end "Repeal Info"
        | Field | Value |
        | :---: | :---: |
        | ID | HoS#{ID} |
        | Authors | [{AUTHOR NATION NAME}](https://nationstates.net/nation={AUTHOR NATION NAME}) and [{CO-AUTHOR NATION NAME}](https://nationstates.net/nation={CO-AUTHOR NATION NAME}) |
        | Date passed | {DATE} |
        | Voting thread | [:lucide-external-link: Link]({VOTING THREAD LINK}) |
        | Applies to | [:lucide-link: {REPEALED BILL TITLE}](./{REPEALED BILL FILE NAME}.md) |
    
    ## :halls-star: Preamble
    {PREAMBLE, with line breaks between each line}
    
    ## :halls-star: Section I – {SECTION TITLE}
    1. {CLAUSE 1}
    ```
    
=== "Constitutional Amendment"
    ```
    ---
    icon: lucide/file-text
    tags:
      - archive
      - constitutional-amendment
    ---
    # {BILL TITLE}
    !!! abstract
        A constitutional amendment that {SUMMARY OF CHANGES}
    !!! info inline end "Amendment Info"
        | Field | Value |
        | :---: | :---: |
        | ID | HCA#{ID} |
        | Author | [{AUTHOR NATION NAME}](https://nationstates.net/nation={AUTHOR NATION NAME}) |
        | Date passed | {DATE} |
        | Voting thread | [:lucide-external-link: Link]({VOTING THREAD LINK}) |
        | Applies to | [:lucide-link: Constitution](./constitution.md) |
    
    ## :halls-star: Preamble
    {PREAMBLE, with line breaks between each line}
    
    ## :halls-star: Article I - {ARTICLE TITLE}
    1. {CLAUSE 1}
    ```

=== "Decree"
    ```
    ---
    icon: lucide/file-text
    tags:
      - archive
      - statutory
      - decree
    ---
    # {DECREE TITLE}
    !!! abstract
        A decree that {SUMMARY OF CHANGES}
    !!! info inline end "Law Info"
        | Field | Value |
        | :---: | :---: |
        | ID | DEC#{ID} |
        | Author | Triune Circle |
        | Date passed | {DATE} |
        | Decree proclamation | [:lucide-external-link: Link]({ANNOUNCEMENT MESSAGE LINK}) |
        | Status | :lucide-badge-check: In Effect |
    
    ## :halls-star: Article I – {ARTICLE TITLE}
    1. {CLAUSE 1}
    ```

=== "Honorary Title"
    ```
    ---
    icon: lucide/file-text
    tags:
      - archive
      - honorary-title
    ---
    # {NOMINEE} for {TITLE}
    !!! abstract
        A nomination of {NOMINEE} for the title of {TITLE}, awarded for {SUMMARY OF REASONING}
    !!! info inline end "Nomination Info"
        | Field | Value |
        | :---: | :---: |
        | Recipient | [{NOMINEE NATION NAME}](https://nationstates.net/nation={NOMINEE NATION NAME}) |
        | Sponsor | [{AUTHOR NATION NAME}](https://nationstates.net/nation={AUTHOR NATION NAME}) |
        | Date ratified | {DATE} |
        | Voting thread | [:lucide-external-link: Link]({VOTING THREAD LINK}) |
        | Awarded under | [:lucide-link: The Honorary Titles Act](../statutory/honorary.md) |
    
    ## :halls-star: Preamble
    {PREAMBLE, with line breaks between each line}
    
    ## :halls-star: Section I – Nominee Information
    **Name of Nominee**: [{NOMINEE NATION NAME}](https://nationstates.net/nation={NOMINEE NATION NAME})
    **Title Proposed**: {TITLE}
    
    ## :halls-star: Section II – Justification for Nomination
    {JUSTIFICATION}
    ```

=== "Order of Merit"
    ```
    ---
    icon: lucide/file-text
    tags:
      - archive
      - order-of-merit
    ---
    # {NOMINEE} for {ORDER} ({RANK})
    !!! abstract
        An announcement of the awarding of the {ORDER} to {NOMINEE} for {SUMMARY OF REASONING}.
    !!! info inline end "Award Info"
        | Field | Value |
        | :---: | :---: |
        | Recipient | [{NOMINEE NATION NAME}](https://nationstates.net/nation={NOMINEE NATION NAME}) |
        | Date awarded | {DATE} |
        | Award proclamation | [:lucide-external-link: Link]({ANNOUNCEMENT MESSAGE LINK}) |
        | Awarded under | [:lucide-link: The Honorary Titles Act](../statutory/honorary.md) and the [:lucide-link: Orders of Merit Act](../statutory/amendment/merit.md) |
    
    ## :halls-star: Triune Circle Announcement[^1]
    {ANNOUNCEMENT MESSAGE, with Discord @s of users and channels replaced with Markdown links and footnoted with [^2], for example}
    
    [^1]: The award was announced by {TRIUNE CIRCLE MEMBER}, {LUMINARCH / THEN-AETHERION}.
    [^2]: Here, the original announcement instead gave a link to {NOMINEE}'s Discord account.
    ```

**Add to site navigation**

Once the page itself is finished, commit it and move to `zensical.toml`. 

Under `nav` (line 32), find the relevant proposal type and add a line for your new law in the following format:
```toml
{ "{BILL NAME}" = "archive/law/{CATEGORY DIRECTORY}/{FILE NAME}.md" },
```

**Add ID to site navigation (if applicable)**

Remaining in `zensical.toml`, under `[project.plugins.redirects.redirect_maps]` (directly under the end of `nav`), add a line for your new law in the following format (*only if your bill has an assigned ID*):
```toml
"id/{ID, in lowercase with no # (e.g. HoS#1 becomes hos1)}.md" = "archive/law/{CATEGORY DIRECTORY}/{FILE NAME}.md"
```

Commit `zensical.toml`.

**Add law to Archive tables**

Move to `override_src/scripts/table_data.js`.

Add a new row using the correct method for the proposal type:
=== "Statutory (New Law)"
     - Find the section beginning:
        ```js
        // statutory table data
        var s = [
        ...
        ```
    - Scroll down to the bottom of the section, marked with:
        ```js
        ];
        ```
    - Just above `];`, add the row using the following template:
        ```js
        {
          id: "HoS#{ID}", link: "law/statutory/{FILE NAME, no Markdown extension}/", name: "{BILL TITLE}", date: "{DATE, yyyy-mm-dd}", authors: "{AUTHORS wrapped with [nation] tags}"
        },
        ```
=== "Statutory (Amendment)"
    - Find the section beginning:
        ```js
        // statutory table data
        var s = [
        ...
        ```
    - Scroll down to the row of the amended bill, e.g.
        ```js
        {
          id: "HoS#22", link: "law/statutory/mandate/", name: "The Mandate of the Stars Act", date: "2026-09-19", authors: "[nation]Oseao[/nation], [nation]Imantica[/nation], [nation]Stevist Guam[/nation], and [nation]Idinist[/nation]"
        },
        ```
    - If that row has no `_children: [` tag, add one:
        ```js
        { 
          id: "HoS#22", ..., _children: []
        }
        ```
    - Inside the `[]` of the `_children` tag, add the row using the following template:
        ```js
        {
          id: "HoS#{ID}", link: "law/statutory/amendment/{FILE NAME, no Markdown extension}/", name: "{BILL TITLE}", date: "{DATE, yyyy-mm-dd}", authors: "{AUTHORS wrapped with [nation] tags}"
        },
        ```
=== "Statutory (Repeal)"
    - Find the section beginning:
        ```js
        // statutory table data
        var s = [
        ...
        ```
    - Scroll down to the row of the repealed bill, e.g.
        ```js
        {
          id: "HoS#22", link: "law/statutory/mandate/", name: "The Mandate of the Stars Act", date: "2026-09-19", authors: "[nation]Oseao[/nation], [nation]Imantica[/nation], [nation]Stevist Guam[/nation], and [nation]Idinist[/nation]"
        },
        ```
    - Cut that entire row from the statutory table, and paste it into the section beginning:
        ```js
        // repeal table data
        var r = [
        ...
        ```
    - If that row has no `_children: [` tag, add one:
        ```js
        { 
          id: "HoS#22", ..., _children: []
        }
        ```
    - Inside the `[]` of the `_children` tag, add the row using the following template:
        ```js
        {
          id: "HoS#{ID}", link: "law/statutory/repeal/{FILE NAME, no Markdown extension}/", name: "{BILL TITLE}", date: "{DATE, yyyy-mm-dd}", authors: "{AUTHORS wrapped with [nation] tags}"
        },
        ```
=== "Constitutional Amendment"
    - Find the section beginning:
        ```js
        // constitutional table data
        var c = [{
        id: "HC", link: "law/constitutional/constitution/", name: "Constitution", date: "2024-11-26", authors: "Lysaris and [nation]Lumeris[/nation] (aka [nation]Oseao[/nation])",
        _children: [
        ```
    - Scroll down to the bottom of the section, marked with:
        ```js
            ]
        }];
        ```
    - Just above `]`, add the row using the following template:
        ```js
        {
          id: "HCA#{ID}", link: "law/constitutional/{FILE NAME, no Markdown extension}/", name: "{BILL TITLE}", date: "{DATE, yyyy-mm-dd}", authors: "{AUTHORS wrapped with [nation] tags}"
        },
        ```
=== "Decree"
    - Find the section beginning:
        ```js
        // decree table data
        var d = [
        ...
        ```
    - Scroll down to the bottom of the section, marked with:
        ```js
        ];
        ```
    - Just above `];`, add the row using the following template:
        ```js
        {
          id: "DEC#{ID}", link: "law/decree/{FILE NAME, no Markdown extension}/", name: "{DECREE TITLE}", date: "{DATE, yyyy-mm-dd}"
        },
        ```
=== "Honorary Title"
    - Find the section beginning:
        ```js
        // honorary title table data
        var h = [
        ...
        ```
    - Scroll down to the bottom of the section, marked with:
        ```js
        ];
        ```
    - Just above `];`, add the row using the following template:
        ```js
        {
          link: "law/honorary/{FILE NAME, no Markdown extension}/", title: "{HONORARY TITLE}", recipient: "{RECIPIENT wrapped in [nation] tags}", date: "{DATE, yyyy-mm-dd}", authors: "{AUTHORS wrapped with [nation] tags}"
        },
        ```
=== "Order of Merit"
    - Find the section beginning:
        ```js
        // order of merit table data
        var o = [
        ...
        ```
    - Scroll down to the bottom of the section, marked with:
        ```js
        ];
        ```
    - Just above `];`, add the row using the following template:
        ```js
        {
          link: "law/oom/{FILE NAME, no Markdown extension}/", order: "{ORDER OF MERIT}", rank: "{ORDER RANK}", recipient: "{RECIPIENT wrapped in [nation] tags}", date: "{DATE, yyyy-mm-dd}"
        },
        ```

Commit `table_data.js`, push your changes, and your new law has been created!

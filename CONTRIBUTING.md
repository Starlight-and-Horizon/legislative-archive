# Contribution Guide
## Project Structure
### Libraries
Archiver is built with a combination of [Zensical](https://zensical.org and [Tabulator](https://www.tabulator.info) tenuously linked together.

### Site
Zensical site configuration lives in `zensical.toml` and controls broad theming, automatic features and the inbuilt site navigation.

### Pages
Site pages are written in Markdown and are found in `docs`. 
All pages follow the standard Zensical syntax. 
Pages will be built to HTML automatically if they are in the `docs` folder, but will not show up in navigation without an entry in the `nav` section of `zensical.toml`.

### Scripts and stylesheets
Scripts and stylesheets are read from `docs/scripts` and `docs/stylesheets`, but only if they have an entry in the `extra_javascript` and `extra_css` sections of `zensical.toml`.
For performance reasons, in production only minified scripts and stylesheets are used, so the aforementioned directories are left empty. 
!!! important
	When developing locally, make sure to manually copy or minify source files into `docs/scripts` and `docs/stylesheets`.
Source files for custom libraries are located in `override_src/scripts` and `override_src/stylesheets` respectively.
The project uses the Tabulator and Luxon JS libaries, which are fetched at build time by the deployment workflow. You must fetch these manually if developing.

## Creating a new page
### Step 1: Create the actual page
Create a Markdown file in the relevant sub-directory of `docs`:
- Guides go in the top-level `docs` directory
- Archive-specific content goes in the `docs/archive` sub-directory
	- Laws go in `docs/archive/law` and their relevant sub-directory by type

Write the Markdown file. All pages should have an icon and tags set in the frontmatter of the file. 

Laws should use the `abstract` and `info` admonitions found in every law page.

### Step 2: Register in site navigation
The page will not show up in navigation unless it has an entry in the `nav` section of `zensical.toml`, which is a list of key-value pairs forming a navigation hierarchy.
Locate the relevant sub-category for your new page, and add an entry in the form:

```{ "name" = "path/relative/to/docs.md" }```

The path should link to the Markdown page relative to the `docs` top-level directory, and end with the `.md` extension.

### Step 3: Add to Archive tables (if a law)
If the page is a new law, it needs to be added to the archive tables. These are located in `override_src/scripts/archive_tables.js`, at the beginning of the file.

Locate the relevant data table. The tables are stored as JS arrays of objects. 
Each table row is a new object in the table array, similar to this example:

```
{
	link: "path/relative/to/archive/",
	name: "Law Name",
	date: "YYYY-MM-DD",
	authors: "[nation]Author 1[/nation] and [nation]Author 2[/nation]"
}

```

Each row must have the `link`, `name`, `date` and `authors` keys.
`link` is the path to the page relative to the `docs/archive` sub-directory, and should end **without** the `.md` extension (as this references post-build HTML pages instead of pre-build Markdown files).
`name` is the name of the law as a string.
`date` is the date of passage in `YYYY-MM-DD` format.
`authors` is the list of authors, where wrapping a name in `[nation]` tags links it to that NationStates nation.

!!! important
	The capitalisation of nations in `[nation]` tags is relevant as it will be displayed. Please endeavour to make nation capitalisation match what is shown on the site.

A row can also have the `_children` key: this should be an array of further row objects, which are amendments or repeals of the parent bill.




 
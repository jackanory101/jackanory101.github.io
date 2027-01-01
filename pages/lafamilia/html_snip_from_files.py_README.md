# html_snip_from_files.py

Builds a list of Markdown links in `index.md` from the files in `docs/`.

## Folder layout

```
site/
├── html_snip_from_files.py
├── index.md
└── docs/
    ├── descript.ion        (optional)
    ├── a-page.html
    └── Some Folder/
        ├── descript.ion    (optional)
        └── My Report.pdf
```

## Setting up index.md

`index.md` must already exist and contain these two markers:

```
<!--links start-->
<!--links end-->
```

Each run replaces everything between them, so don't add anything there by hand. The rest of the file keeps its text, and the whole file is saved with Unix (LF) line endings.

## Running it

From Git Bash or Cygwin, in the folder containing `index.md` and `docs/`:

```bash
./html_snip_from_files.py
```

The script runs itself with the Windows Python set in `PY` near the top. Change that line if Python moves. Save the script with Unix (LF) line endings.

## Which files are linked

- `docs/` and all its sub-folders are scanned.
- File types, in any capitalisation: `.html`, `.pdf`, `.epub`, `.docx`, `.vcf`, `.ics`, `.txt`, `.md`, `.zip`.
- Folders ending in ` -` (space, hyphen) are skipped, with everything inside them.
- Files whose name before the extension ends in ` -` are skipped.

## Link format

```
> [Annual report (PDF)](docs/Some%20Folder/My%20Report.pdf)  
```

- The label is the file's description if it has one. Otherwise it is the sub-folder and filename, with `-` and `_` shown as spaces.
- Non-HTML files also get the type, such as `(PDF)`.
- Spaces and other special characters in the link address are encoded.
- Links are sorted by file path, ignoring capitals.

## descript.ion

An optional text file giving one description per line, for files in **the same folder**:

```
a-page.html	Home page
"My Report.pdf" Annual report
```

- Names containing spaces must be in double quotes.
- Names are matched ignoring capitals.
- Folder descriptions are not used.
- Square brackets and backslashes in descriptions are shown literally.
- UTF-8, UTF-16 and Windows ANSI files are read, and Total Commander or 4DOS extra data is handled.


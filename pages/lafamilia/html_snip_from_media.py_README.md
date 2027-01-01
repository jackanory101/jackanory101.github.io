# html_snip_from_media.py

Builds the media section and the document links for the site from the files in `media/`.

## Folder layout

```
site/
├── html_snip_from_media.py
├── index.html
├── media_snippet.html      (generated)
├── docs_snippet.html       (generated)
└── media/
    ├── descript.ion        (optional)
    ├── Some Folder/
    │   ├── descript.ion    (optional)
    │   └── track.mp3
    ├── DOCS/               documents, sub-folders allowed
    └── _DEV/               ignored
```

## Running it

From Git Bash or Cygwin, in the folder containing `index.html` and `media/`:

```bash
./html_snip_from_media.py
```

The script runs itself with the Windows Python set in `PY` near the top. Change that line if Python moves. Save the script with Unix (LF) line endings.

## What it produces

| Output | Contents | How it reaches the page |
|---|---|---|
| `media_snippet.html` | players, images and download links | `index.html` loads it into `<main>` with JavaScript |
| `index.html` | document links inside `<div id="links">` | written directly by the script |
| `docs_snippet.html` | a copy of the document links | not used by the page |

Each run overwrites the two snippet files and replaces **everything** inside `<div id="links">`. The rest of `index.html` is left as it is.

## Media

All of `media/` is scanned, except `media/DOCS` and any folder named exactly `_DEV`.

| Kind | File types |
|---|---|
| Audio | `.mp3`, `.m4a`, `.opus`, `.flac`, `.wav` |
| Video | `.mp4`, `.webm`, `.ogv` |
| Image | `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`, `.svg` |

Each file gets a player or image, its description (if any) and a download link.

- Folders appear in reverse alphabetical order, and files within each in alphabetical order.
- Files directly in `media/` come last, with no title.
- A folder's title is its description, or otherwise its path below `media/`.
- A folder ending in `-` has no title, but its files are still shown.
- Folders with no media files of their own are left out.

## Documents

Files in `media/DOCS` and its sub-folders with these types are linked: `.html`, `.pdf`, `.epub`, `.docx`, `.vcf`, `.ics`, `.txt`, `.md`, `.zip`.

- The link text is the file's description, or otherwise its filename including the extension.
- Links are separated by `|` and sorted by path, ignoring capitals.
- If `media/DOCS` doesn't exist, `index.html` is not changed, so any earlier links remain. If it exists but has no matching files, the links div is emptied.

## descript.ion

An optional text file giving one description per line:

```
track.mp3	Opening theme
"My Talk.pdf" Slides from the talk
Some Folder	A nicer folder title
```

- Separate the name and description with a tab, or with a space. With a space, quote names that contain spaces.
- A file is described in the `descript.ion` in **its own** folder.
- A folder's title is set in the `descript.ion` in its **parent** folder. This applies to media folders only.
- Names are matched ignoring capitals. Lines starting with `;` are ignored.
- Descriptions are inserted as raw HTML. Don't use `</div>` in a document's description, as it would break the next update of the links div.
- UTF-8, UTF-16 and Windows ANSI files are read, and Total Commander or 4DOS extra data is handled.

## Previewing locally

Opening `index.html` straight from disk won't load the media, because browsers block the JavaScript request. Serve the folder instead:

```bash
"c:/Users/tom/Documents/bin/apps/python/python-313/python.exe" -m http.server
```

Then open <http://localhost:8000>.

## Publishing

Upload `index.html`, `media_snippet.html`, the stylesheet `hero_glass.css` and the `media/` folder.


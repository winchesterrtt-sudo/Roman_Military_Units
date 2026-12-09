# Roman Military Units and Postings

**Live page:** [Roman Military Units and Postings on Winchester Rogue Traders](https://www.winchesterrtt.com/roman-military-units). More Roman research tools: [People of the Roman World](https://www.winchesterrtt.com/roman-names), [Roman History Timeline](https://www.winchesterrtt.com/roman-history-timeline), [Roman Gods and Cults](https://www.winchesterrtt.com/roman-gods), [Roman Offices, Ranks and Priesthoods](https://www.winchesterrtt.com/roman-offices) and the [Winchester Rogue Traders home page](https://www.winchesterrtt.com/).

A searchable list of **over 1,000 postings of Roman army units**: the legions from Augustus to about AD 400, legions on named campaigns, every unit known in Roman Britain, auxiliary alae and cohorts in the other provinces, the fleets, and the late frontier garrisons of the *Notitia Dignitatum*.

The project is by Mark Vickery. It is a companion to *People of the Roman World*, his list of over 280,000 people from the Roman world.

**Search it:** https://winchesterrtt-sudo.github.io/Roman_Military_Units/ (once published; see the upload steps below)

## What you can search

- **Unit:** any part of the name, in any spelling (Iulia and Julia, Uala and Vala).
- **Place or province:** the ancient posting name, the modern place and the province.
- **Commander or officer:** the commanders and officers named for the unit at that posting.
- **Filters:** designation (legion, ala, cohort, classis...), unit type (infantry, cavalry, naval, mixed), citizenship status, area or source group, confidence, and a date range (undated postings are hidden while a date is set).
- **Details:** click a row for the notes, unit size, commanders, officers, evidence, sources and a map link.

## Where the postings come from

| Group | Postings |
|---|---|
| Legions, empire-wide, and legions on named campaigns (Britain's legions are counted under Britain) | 77 |
| Britain: legions, alae, cohorts, irregular units, the fleet and the late garrison | 90 |
| Auxiliary units in the other provinces, found by script in the LIST inscription data | 356 |
| Late Roman frontier garrisons, from the *Notitia Dignitatum* | 503 |
| Fleets and the Praetorian Guard at Rome | 20 |

See `LICENSE` for the full credits and licences. The list's own notes and limits are in the `Roman_Military` project README.

## How the site works

There is no server and no database. `index.html` and `app.js` read one file, `data/postings.json` (about 0.6 MB), and search it in the browser. The file is built from `Roman_Military_Postings.txt` by `scripts/build_site_data.py` in the project folder.

## Files

- `index.html`, `app.js`: the page (same look and behaviour as the People of the Roman World search).
- `data/postings.json`: the data.
- `LICENSE`, `README.md`, `readme.txt`, `SEO_Info.txt`: licence, descriptions and web page names.

## Updating the site

1. Edit the units in the project's scripts and rebuild `Roman_Military_Postings.txt` (`scripts/build_postings.py`).
2. Run `python scripts/build_site_data.py` in the project folder.
3. Upload the changed files in `WebFiles` to the GitHub repository.

## Putting it on GitHub Pages

1. On GitHub use the public repository `Roman_Military_Units` (https://github.com/winchesterrtt-sudo/Roman_Military_Units).
2. Upload everything inside `WebFiles` (index.html, app.js, data, LICENSE, README.md) to the root of the repository.
3. Settings, then Pages: deploy from the `main` branch, `/ (root)` folder.
4. The page is then at https://winchesterrtt-sudo.github.io/Roman_Military_Units/ and can be embedded in Squarespace with the code in `SEO_Info.txt`.

&copy; 2026 Mark Vickery. Licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

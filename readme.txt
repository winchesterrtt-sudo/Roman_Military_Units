ROMAN MILITARY UNITS AND POSTINGS
=================================

Live page: https://www.winchesterrtt.com/roman-military-units
More Roman research tools:
  People of the Roman World: https://www.winchesterrtt.com/roman-names
  Roman History Timeline: https://www.winchesterrtt.com/roman-history-timeline
  Roman Gods and Cults: https://www.winchesterrtt.com/roman-gods
  Roman Offices, Ranks and Priesthoods: https://www.winchesterrtt.com/roman-offices
Winchester Rogue Traders: https://www.winchesterrtt.com/

A searchable list of over 1,000 postings of Roman army units: legions from
Augustus to about AD 400, legions on named campaigns, every unit known in
Roman Britain, auxiliary alae and cohorts in the other provinces, the fleets,
and the late frontier garrisons of the Notitia Dignitatum.

It is a companion to "People of the Roman World", Mark Vickery's list of over
280,000 people from the Roman world.

HOW TO SEARCH
- Unit: any part of the name, in any spelling (Iulia or Julia).
- Place or province: the ancient posting name, the modern place, the province.
- Commander or officer: names given for the unit at that posting.
- Filters: designation (legion, ala, cohort, classis...), unit type (infantry, cavalry, naval, mixed), citizenship status, area or source group, confidence, date range.
- Click a row for notes, unit size, commanders, officers, evidence, sources and
  a map link.

FILES
- index.html and app.js: the page. It has no server and no database.
- data\postings.json: the data (built from Roman_Military_Postings.txt by
  scripts\build_site_data.py in the project folder).
- LICENSE: licence (CC BY-SA 4.0) and source credits.
- README.md: the GitHub description and upload steps.
- SEO_Info.txt: page title, description and embed code.

REMAKING THE DATA
  cd C:\Users\vicke\Documents\Rome\Roman_Military
  python scripts\build_site_data.py
Then upload the changed files to the GitHub repository.

LIMITS
Dates are often the span of surviving evidence, not true arrival and departure
dates. Many forts have no known garrison for long periods. Units found by
script in inscriptions are matched by name and findspot and can contain errors.

(c) 2026 Mark Vickery. CC BY-SA 4.0.

Name_Search (04/12/2026): the list has a Name_Search column (all spellings and short forms of the unit name, place names and commanders). The search page reads it, so "coh 1 tungrorum", "Julia" or an old spelling finds the unit.

# Create the Future

8th grade Maker project, 2027. A static site with no build step.

| Page | What it is |
| --- | --- |
| `index.html` | Student home: hero, lessons by season, timeline, exhibition |
| `lesson.html?n=1` … `?n=17` | One page per lesson. Lessons 1 to 5 are open, 6 to 17 show "Coming soon" |
| `teacher/` | Teacher area (password): rubrics lesson by lesson, material, removed from class, students, groups, overview |
| `teacher/plan.html` | Full plan of the 17 lessons, with the TV slides and the PDFs to print |

## The plan

- **Failed Success**: lessons 1 to 5 (Feb 15 to Mar 15)
- **Idea to Business**: lessons 6 to 13 (Mar 29 to May 17), then the Wildcard lesson (May 24)
- **The Launch**: lessons 14 to 17 (Aug 2 to Aug 23)
- **Exhibition**: August 28 and 29, 2027

## Where to edit

- `assets/js/data.js`: companies, case files, research questions, lessons, calendar, rubric.
- `assets/js/sketch.js`: the sketchbook models. Every model has the header Name, Class, Date and Lesson topic.
- `assets/print/`: PDFs to print. `assets/img/`: images. `assets/logos/`: company logos (Wikimedia Commons).

## Data

Supabase project `imodobxbarcsjylvitxt`. The tables are in the `private` schema (`ctf_teachers`, `ctf_students`,
`ctf_records`, `ctf_groups`) and are not open to the API. The site calls only the `public.ctf_*` functions, and each call
checks the teacher password on the server. Structure: `supabase/ctf_schema.sql`.

## Publish

GitHub Pages (Settings → Pages → Deploy from branch `main`, folder `/`) or Vercel (import the repo, no settings).

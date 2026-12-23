# Coursepath

English-language, independent course planner for YRDSB students working toward an Ontario Secondary School Diploma. Open **Coursepath.html** directly in a modern desktop browser. The single file includes course data and university logos. Only the external reference links require an internet connection.

## Using the planner

1. Select your current grade. **My plan** and **Predict** both require at least one course in progress or completed during this school year. An earlier or planned course alone cannot unlock a plan. If you are taking a course from a different grade level this year, confirm its school year. **Course overview** remains available without an entry.
2. Search or paste course codes separated by spaces, commas or newlines. **Build my plan** or **Explore programs** accepts one to eight courses at a time. Use **Add courses** afterward to add previous or planned courses. Use **Save & add more** for a second batch. You can edit each course's status, school year and optional mark in **My courses**. On phones, tap **My courses** to expand the vertical list when you have three or more entries.
3. **My plan** proposes eight credits for one school year. The total includes courses already assigned to that year. Civics and Career Studies each take half a credit. Open any row for the reason, prerequisite and school listings. Electives can be exchanged. Continue to the next grade to preview a pathway that assumes the earlier suggestions are passed.
4. **Predict** ranks pathways using related coursework. Completed courses receive more weight than courses in progress. Optional marks refine the order. Planned courses do not affect the ranking. Expand **Related courses** on a program to read the full course names. Initial **Predicted** electives use the chosen university program, current-year subjects and prerequisite checks. Open a row to see the rationale. Only actual current-year entries count as evidence of a subject connection. Earlier courses and future plans inform readiness and prevent duplicates.

   Choose **Take the interest quiz** to rerank electives for the year you are viewing. Answer at least one question. You can also select specific elective suggestions to leave out. **Interest match** marks suggestions related to the answers. **Your choice** marks a manual swap. Required subjects, previously entered courses and manual swaps remain in place. Select **Change interests** and **Restore predictions** to undo the quiz and its exclusions.
5. **Course overview** filters the district catalogue by school, grade, subject, code and potential credit use. School-specific and non-credit codes have a separate list.

## Coverage and limits

The planning guide uses published information available in December 2026 for fall 2027 entry. The 140 options include admission categories, campus-specific programs and intended majors that students select after admission. Counts are Waterloo 16, Toronto 20, McMaster 17, Ottawa 16, McGill 18, UBC 16, Queen’s 20 and Western 17.

The [YRDSB public directories](https://app.myblueprint.ca/public/courses/yrdsb) supplied 7,079 local listings across 34 directories, including iGrad. They were grouped into 447 course entries and 1,065 other listings such as local packages and administrative codes. Paired civics and career listings can appear under both half credits. Course prerequisites use a representative listing, plus manually reviewed common routes. Not all calendars identify their academic year. School-specific substitutions, local restrictions and future availability need confirmation with guidance.

An eight-credit plan is a proposed course load. The planner does not assign periods, check timetable conflicts, guarantee a place, certify OSSD completion or make an admission decision. An incomplete transcript may lead to conditional suggestions. Priorities are entered courses, compulsory subjects, entry requirements, prerequisites and then electives. The planner flags an overload when keeping both existing and required subjects would exceed eight credits.

Six-course estimates use entered marks for eligible subjects, including prerequisites. Engineering estimates for Toronto and Queen’s use the five required subjects. UBC receives a separate review without a six-course estimate. A mark below an individual threshold is flagged independently of the overall average. Early admission, repeated courses, special access routes, residency and language testing may require additional review.

**Privacy** — Courses, marks and quiz answers stay in the running page. There is no sign-in, persistent storage, analytics or student-data endpoint. Refreshing or leaving clears the entries. University links open in a separate tab.

## Development and verification

The runtime uses plain HTML, CSS and JavaScript. To change a rule, edit `data/programs.js`, `data/pathways.js` or `data/campuses.js` and rebuild. The rule engine is in `engine.js` and `schedule.js`. The directory builder uses a snapshot of public listings and the provincial course-code reference. No network calls are required for the following commands.

```sh
node tools/catalog.cjs
node test/engine.cjs
node tools/build.cjs
node test/browser.cjs Coursepath.html
node tools/serve.cjs
```

The browser test needs Playwright and a local Chrome installation. The preview server listens on 127.0.0.1 port 4178 and serves only the single HTML file. In the app, **Sources & coverage** links to the [Ontario course list](https://data.ontario.ca/en/dataset/ministry-defined-courses), [YRDSB graduation requirements](https://www2.yrdsb.ca/schools-programs/secondary-school/course-planning-and-graduation/graduation-requirements), admission sources and logo files. Each program has its own requirements link.

Contains information licensed under the [Open Government Licence – Ontario](https://www.ontario.ca/page/open-government-licence-ontario). University names and logos remain the property of their respective owners. Images are embedded from the Wikimedia sources recorded in `data/logos.js`. Coursepath is independent of the schools and universities. Review branding and redistribution permissions before any public deployment.

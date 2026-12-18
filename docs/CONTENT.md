# Writing content

## Case studies: start with a decision

Before choosing sections, finish this sentence in your notes: “People needed [goal], but
[constraint]. We chose [decision] because [evidence]. That meant [consequence].” If a part is
unknown, ask for it or narrow the claim. The sentence is a planning tool, not a copy template.

### How Interstack tells its story

[Interstack](../src/content/cases/interstack-b.mdx) follows a hiring platform from a blank page
to hand-off. The hero shows the finished work first. The overview and timeline establish what
two designers took on in about four months. Denys led product strategy and UX; the art director
led brand strategy and identity. Research explains why missing pay and unclear requirements mattered.

The story gets specific in **04.1 Roles**: “Two workspaces, one account.” Job seekers and
recruiters have different tasks, yet the same person can do both. Separate workspaces protect
that distinction. Switching roles from the profile menu avoids a second login. The brand examples
show how the identity works outside the app. **04.2 Job search** connects the research to pay
on search cards and required skills on the job page. The case closes at design hand-off.

Borrow that movement from context to a concrete choice to its consequences. The six section
names, brand work and timeline belong to this particular project.

### Choose the structure the work needs

- **Open with the product.** In one sentence, name the people, their task and what changed.
  Use the overview for role, team, scope and duration. Let the first visual show the work.
- **Build the middle around questions.** Give each section one job. Include a research method
  when you can say what it revealed or ruled out. Explain a trade-off where it affected the
  design. A redesign might revolve around a single before/after comparison; an experiment
  might follow a hypothesis, a test and what remains unresolved.
- **Close at the last verified point.** Name what was designed, tested, handed off or launched.
  These are different milestones. Add a reflection only if it changes what you would do next.
  Interstack’s four months and two workspaces describe scope, not adoption or hiring speed.
  For measured impact, give the comparison, time period and source.

### Tone of voice

Write in plain English, as a designer explaining the work to a peer. Use **I** for a decision
Denys personally owned, **we** for team work, and the user as the subject when describing a
task. Use past tense for project choices and present tense for behaviour shown in the design.

Prefer a specific action over praise. Instead of “We created a seamless hiring experience,”
write “A job seeker can switch to recruiting from the profile menu without signing in again.”
The second version tells the reader exactly what to look for. Avoid claiming that something
was easier, faster or more trusted unless there is evidence.

### Write for scanning and for a closer look

- Use a short numbered label for navigation and a sentence for the takeaway. “Roles” tells
  readers where they are; “Two workspaces, one account” tells them what matters.
- Follow with a short paragraph explaining why. Put inventories in rows, not in the headline.
  Let a diagram’s statement carry the takeaway when a separate heading would repeat it.
- Pair each claim with the right visual: a map for scope, consecutive screens for a task,
  a detail for a control. A dashboard mockup can establish context; to demonstrate role
  switching, show the menu and the destination. Use captions to direct attention and alt text
  to describe what is visible. See [Design](DESIGN.md) for components and layout.

### Before publishing

Read just the intro, section takeaways and result. Can you follow the story and identify
Denys’s contribution? Check counts against their sources (sites reviewed and competitors
benchmarked may be different sets). Resolve or remove bracketed placeholders, including
credits and missing outcomes. Keep unfinished cases in draft. Never invent metrics or quotes.

## Case frontmatter

See `src/content.config.ts`. Required: title (lowercase), order, summary, intro, year, duration,
role, team, scope, result, theme. `access: password` for NDA work. `draft: true` hides in production.

## NDA rules

- Describe the client by type: "Global commercial real estate leader, 100+ countries".
- Redraw UI with fake data and neutral branding, or show frameworks / flows only.
- Relative numbers only ("−40% time-to-insight").
- Never pair a client name with a case, UI or number.

## Lab articles

Use [The canyon between doing and leading](../src/content/lab/the-canyon.mdx) as an editorial
reference, not a required outline. See [Lab article design](DESIGN.md#lab-articles) for the
reading layout, figure mechanics and review checklist.

Create `src/content/lab/<slug>.mdx` for an illustrated article. Set `kind: Article`, `title`,
`date` (`YYYY-MM-DD`) and `summary`. Include `readingTime` (e.g. `4 min`) when known.
Use `draft: true` until ready. Omit `href` for an internal article: the filename supplies
the route, and Lab lists it automatically by date. An `href` opens an external destination
instead of generating an article page.

The template supplies the title and summary. Write the summary as a short introduction:
it also appears in the list tooltip and page description. Start the body with the first
idea or an illustration, not another heading repeating the title.

### Choose the form that explains the idea

- **A change in perspective:** open with a visual metaphor if it makes the premise easier
  to grasp. The canyon shows why leadership is a leap rather than another step.
- **A sentence worth pausing on:** use Markdown `>` for a pull quote in the flow of the
  argument. Don't repeat the same line in the adjacent paragraph.
- **Two definitions:** use a `<dl>` with a `<div>` wrapping each `<dt>` and `<dd>`.
  Keep descriptions parallel so readers can compare them even when stacked.
- **A trade-off:** explain the dimensions, insert the plot, then interpret a specific
  position. The canyon article introduces risk and return before the plot and explains
  the bottom-right point afterward. Don't add numerical scales without evidence.
- **A checklist:** use a Markdown ordered list with a bold lead, a hard line break and
  a short explanation. Let the template number the items.
- **Attribution:** finish with an `<aside>` distinguishing the source's ideas from the
  author's reflections.

Import static figures after frontmatter and place each at its point of use. For example,
these are the two calls in the reference article, separated by prose in the actual MDX:

```mdx
import CanyonFigure from '@/components/lab/CanyonFigure.astro';

<CanyonFigure kind="canyon" />

<CanyonFigure kind="portfolio" />
```

Before publishing, check both `/lab` and `/lab/<slug>` locally. If a new file is missing
from the list and its URL returns 404, restart the dev server and verify both again.

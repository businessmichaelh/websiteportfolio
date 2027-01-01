# Design direction

A calm, plain-spoken page about someone who works on physical AI racks: the portrait and the rack do the talking.

**First thing noticed:** the name beside the portrait. **Main action:** View resume.

## Colour, and the job each one does
| Token | Value | Job |
|---|---|---|
| `--wall` | `#c2bbaf` | Sampled from the wall in the portrait. Home and Contact. |
| `--suit` | `#19181a` | Sampled from the suit. Text, and the Work page. |
| `--yellow` | `#ffc533` | Skills page, the cable on About, and Michael's part in the pictures on Work. |
| `--cool` | `#0b4aa8` | Main button, and the About page. Its lighter form is coolant going in. |
| `--green` | `#0f6240` | Projects page, and one cable on Skills. |
| `--warm` | `#ff7a66` | Coolant coming out. Nowhere else. |

## Type
Archivo, plus the system monospace font inside the terminal. Wide and bold for the name and headings, normal width for everything else.
Six sizes: small, body, lead, sub-heading, heading, name.

## Layout
Six short pages: Home, Work, Projects, Skills, About, Contact. Each has its own solid colour and one picture that carries the content. On a laptop each fits in one window; add a page or cut text before letting one scroll.
Scrolling past the end of a page opens the next one in menu order (`pages.js`); the footer on each page also links to the pages before and after it. Contact, the end of the site, has the full footer.
Browsers keep `styles.css` and the scripts for 4 hours. When one changes, raise `?v=2` in every page, or returning visitors get the new page with the old styles.
The header and footer are copied into each page, so change it in all of them (Home leaves out the name and the Resume link, which it already shows).
Spacing steps: 4, 8, 12, 16, 24, 32, 48. Corners: 3px on controls, square elsewhere.

## Do
- Say each fact once, in the place it matters most.
- Connect a heading to its content with a cable, port or key number, so nothing floats.
- Tie achievements to the part of the rack they concern.
- Use numbers only if they are on the resume, and draw them so they can be counted (10 servers, then 14).
- On Skills, every job names skills from the lists beside it and a line of proof from the resume.
- Name buttons by what they do.
- Mark exceptions only ("In progress"), not the norm.

## Don't
- No glows, gradients as decoration, or neon.
- No emoji or symbols as icons.
- No code-styled labels outside the terminal on Home, which has to keep working as one.
- No grids of identical cards or tag clouds.
- No small label above a heading.

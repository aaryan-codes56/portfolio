# Aaryan Krishna | Portfolio

My portfolio site, with a case study for each project: the problem, how it works step by step, and what I would change.

**Live site: [aaryankrishna.vercel.app](https://aaryankrishna.vercel.app)**

I am a B.Tech Computer Science and AI student at Newton School of Technology, Rishihood University,
open to software, full-stack, data and AI/ML internships.
Contact me by [email](mailto:aaryankrishna009@gmail.com) or on [LinkedIn](https://www.linkedin.com/in/aaryan-krishna-840217317/).

## Projects on the site

| Project | What it is | Case study |
| --- | --- | --- |
| Poppin | Website and organiser dashboard for a flea market brand in Patna | [Read](https://aaryankrishna.vercel.app/projects/poppinflea) |
| RexAI | Compares a job posting with your resume, then helps you fix the gaps and practise | [Read](https://aaryankrishna.vercel.app/projects/rexai) |
| Recount | Answers questions about a database or CSV file, and checks every number against the result | [Read](https://aaryankrishna.vercel.app/projects/recount) |
| Mizaaj | Small Hinglish sentiment model that scores level with Gemini and runs in the browser | [Read](https://aaryankrishna.vercel.app/projects/mizaaj) |
| fireWild | Predicts where a wildfire will burn the next day, comparing tree models with neural networks | [Read](https://aaryankrishna.vercel.app/projects/firewild) |
| Dynamic Branch Prediction Unit | Branch predictor in Verilog, built into a five-stage RISC-V pipeline | [Read](https://aaryankrishna.vercel.app/projects/branch-prediction) |
| Private Network Platform | DNS, HTTPS, load balancing and failover on four laptops, with no cloud | [Read](https://aaryankrishna.vercel.app/projects/private-network) |
| ResearchScope AI | Research assistant that turns a medical question into a sourced report | [Read](https://aaryankrishna.vercel.app/projects/researchscope) |
| UK Road Safety Analysis | Data cleaning, statistics and a Tableau dashboard of UK road accidents | [Read](https://aaryankrishna.vercel.app/projects/uk-road-safety) |
| Cardiovascular Risk Assessment | Analysis of about 10,000 patient records | [Read](https://aaryankrishna.vercel.app/projects/cardio-risk) |
| Amara | Home-services marketplace with live availability and safe booking | [Read](https://aaryankrishna.vercel.app/projects/amara) |

The branch prediction page includes a working 2-bit predictor you can try in the browser.

## Built with

React 19, Vite 7, React Router 7, Framer Motion and plain CSS. Fonts are self-hosted, the contact form uses EmailJS,
and the site is hosted on Vercel.

- **Accessible motion:** animations and the custom cursor switch off for visitors who prefer reduced motion. Touch
  devices keep their normal behaviour.
- **Light pages:** images come in three widths so each screen downloads a suitable one, and videos load only on play.
- **Shareable links:** the build writes a separate HTML page for every case study, with its own title and preview text,
  plus a sitemap.

## Run it locally

You need Node 20.19 or later in the 20 series, or 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Builds the site into `dist/`, including the case study pages and sitemap |
| `npm run preview` | Serves the finished build at http://localhost:4173 |

Pushing to `main` deploys the site through Vercel.

## Edit the content

Text lives in data files, so most updates do not touch the components.

| To change | Edit |
| --- | --- |
| Name, links, email, hero text, page title | `src/data/site.js` (also the tags in `index.html`) |
| Projects and case studies | `src/data/projects.js` |
| Skills, experience, education, about text | `src/data/profile.js` |
| Resume | `public/Aaryan-Krishna-Resume.pdf` |
| Colours, type sizes, spacing | `src/styles/tokens.css` |

### Add a project

1. Add an entry to `src/data/projects.js`. The first seven projects get a full feature on the home page, and the rest
   appear as cards.
2. Save its screenshot in `src/assets/projects/` at three widths: `<name>-720.webp`, `<name>-1080.webp` and
   `<name>-1440.webp`. With `cwebp` installed:

   ```bash
   for w in 720 1080 1440; do cwebp -q 83 -resize $w 0 screenshot.png -o src/assets/projects/<name>-$w.webp; done
   ```
3. To include a screen recording, save it as `src/assets/videos/<name>.mp4` and add a `video` field. The ResearchScope
   entry is an example.

### Contact form

The EmailJS IDs in `src/data/site.js` are public by design. To use your own, set `VITE_EMAILJS_SERVICE_ID`,
`VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`. The template expects `user_name`, `user_email` and `message`.

## Project structure

```text
public/          favicon, resume, social preview image, robots.txt
scripts/         writes the case study pages and sitemap after each build
src/
  assets/        portrait, project images and videos
  components/    one folder per component, with its CSS
  data/          all site content
  hooks/         page titles, active section, media queries
  pages/         home, case study and not-found pages
  styles/        design tokens and global CSS
```

# Shwetanshu Sood’s portfolio

The site uses Next.js App Router, React, TypeScript, Tailwind CSS and Three.js. It serves the portfolio content and initial artwork as static files. The browser loads the interactive sculpture separately. Visitors can pause it or browse all three scenes as still images with reduced motion or without WebGL 2.

## Local development

The project was tested with Node.js 24 and npm 11. From the repository root, run the following commands and open [localhost on port 3000](http://localhost:3000).

~~~sh
npm ci
npm run dev
~~~

## Verification

Stop the development server before running a production build in the same directory. The browser tests use the production build on port 3196. Install Chromium once per machine or after updating Playwright.

~~~sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
~~~

The tests cover responsive layouts, keyboard navigation, project details, résumé download, contact form states, reduced motion, Three.js rendering and automated accessibility checks. They intercept Formspree requests, so the tests never send mail.

## Updating the site

- Edit project, profile, education, experience and research data in [src/lib/data.ts](src/lib/data.ts). Omit the demo and GitHub fields when a project has no public links.
- Each featured project needs a matching WebP cover in [public/projects](public/projects), named after its project ID. The TruthLayer and JobPilot covers use screenshots of the sample workspaces. MoodWave and JARVIS use custom illustrations.
- Replace [public/resume.pdf](public/resume.pdf) to update the downloadable CV. The public email and telephone number are in the profile data.
- The existing Formspree destination is configured in [contact.tsx](src/components/sections/contact.tsx). Check the connected inbox if the form owner changes.
- [layout.tsx](src/app/layout.tsx) uses the portfolio domain from the résumé as the base for social previews. Update it when changing domains. The share image is [opengraph-image.jpg](src/app/opengraph-image.jpg).

## Vercel

Deploy the repository root with the Next.js preset and the default output directory. The production build command is `npm run build`. The site needs no additional environment variables. Include the lockfile, public artwork, project covers and the local font in the deployment.

## Artwork and fonts

The generic particle portrait uses a resampled version of Dan Ulrich’s Blender Studio Human Base Meshes v1.4.1, Body Male – Realistic, released under CC0 1.0. The cropped bust comes from [Headmap’s Blender mesh](https://github.com/headmap-app/headmap/blob/main/assets/heads/bl_m.glb). See the [source metadata](https://github.com/headmap-app/headmap/blob/main/assets/heads/heads.json) and [license](https://github.com/headmap-app/headmap/blob/main/assets/heads/licenses/Blender_HumanBaseMeshes_LICENSE.txt). The local binary contains 100,700 samples. Each stores three signed 16-bit position components and three signed 8-bit normal components. The shader generates the knot and wave procedurally.

Manrope is bundled under the [SIL Open Font License](src/app/fonts/Manrope-LICENSE.txt).

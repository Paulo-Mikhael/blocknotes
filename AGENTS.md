# Main rules

- Project's name is BlockNotes

Before each implementation:

- Read the project's structure to match the planned modification with the pattern;
- Read the `app/globals.css` variables to match the planned modification with it;
- Match the planned modification with the Compound Component pattern;
- The pages files must have only one component, if it is necessary to be created another components, it has to be in a 'UI' folder
- Use next `<Link />` instead `<a />`
- Buttons must have "cursor-pointer" tailwindcss class
- SVG images must be in public/svg/{svg name}/

## Design Pattern

> Compound Components

## Project Structure

### Purpose

- This file ins't to describe each file, is to describe what kind of files is in that folder, or project directly related files.

```plaintext
> Example:
├── public/
│   ├── Description: Stores the project's public images files
│   └── svg/
│       └── Description: Stores the project's public svg files
└── README.md
       └── Description: Project's README file

> Difference between files like README.md and tsconfig.json:
README.md => Written by me, it describes my project (directly related);
tsconfig.json => AUto generated, it makes my project work, but it doesn't need to be documented as project structure.
```

### Rules

- In each project's structure modification, modify this file to match the new structure;
- Instead specific descriptions like "Contains reusable Form and Button components" or file names, make it generic because it will change, like "Description: Contains reusable UI components"

#### Ignored Files and Folders

Type: `auto generated files and folders`; <br/>
Names: `.next/`;`node_modules/`;

<!-- Project structure tree -->

```plaintext
├── app/
│   ├── Description: Stores the Next.js application routes, layout, and global styles
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── (Home)/
│       ├── Description: Home Page
│       └── UI/
│           └── Description: Contains reusable Home page UI components
├── components/
│   └── Description: Contains app's components that will be used
├── public/
│   ├── Description: Stores static assets served by the application
│   └── svg/
│       └── Description: Stores SVG assets and components
├── AGENTS.md
└── README.md
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

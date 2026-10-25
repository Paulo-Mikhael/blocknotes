<!-- BEGIN:nextjs-agent-rules -->

# Main rules

- Project's name is BlockNotes

Before each implementation:

- Read the project's structure to match the planned modification with the pattern;
- Read the `app/globals.css` variables to match the planned modification with it;
- Match the planned modification with the Compound Component pattern;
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
- Instead specific descriptions like "Contains reusable Form and Button components", make it generic because it will change, like "Contains reusable UI components"

#### Ignored Files and Folders

Type: `auto generated files and folders`; <br/>
Names: `.next/`;`node_modules/`;

<!-- Project structure tree -->

```plaintext

```

<!-- END:nextjs-agent-rules -->

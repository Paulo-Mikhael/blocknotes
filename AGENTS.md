<!-- BEGIN:nextjs-agent-rules -->

# Main rules
Before each implementation:
- Project's name is BlockNotes
- Read the project's structure to match the planned modification with it;
- Read the `app/globals.css` variables to match the planned modification with it;
- Match the planned modification with the Compound Component pattern;
- Use next `<Link />` instead `<a />`
- Buttons must have "cursor-pointer" tailwindcss class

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
├── app/
│   ├── Description: Contains the Next.js app routes, shared layout, global styles, and favicon
│   ├── (Home)/
│   │   ├── Description: Route group for the home page, served at '/'
│   │   └── UI/
│   │       └── Description: Contains reusable UI components for the home page
│   ├── dashboard/
│   │   ├── Description: Contains the dashboard route served at '/dashboard'
│   │   ├── notebooks/
│   │   │   └── Description: Contains the notebooks route served at '/dashboard/notebooks'
│   │   └── UI/
│   │       └── Description: Contains reusable dashboard UI components
│   ├── notebook/
│   │   ├── Description: Contains the notebook editor route served at '/notebook'
│   │   ├── blocks/
│   │   │   ├── Description: Contains reusable UI components for notebook blocks
│   │   │   ├── add-block/
│   │   │   │   └── Description: Contains reusable notebook block UI components
│   │   │   ├── callout/
│   │   │   │   └── Description: Contains reusable notebook block UI components
│   │   │   ├── date/
│   │   │   │   └── Description: Contains reusable notebook block UI components
│   │   │   ├── diagram/
│   │   │   │   └── Description: Contains reusable notebook block UI components
│   │   │   ├── text/
│   │   │   │   └── Description: Contains reusable notebook block UI components
│   │   │   └── title/
│   │   │       └── Description: Contains reusable notebook block UI components
│   │   └── UI/
│   │       └── Description: Contains reusable notebook UI components
│   └── src/
│       ├── Description: Contains application source code shared by the routes
│       ├── hooks/
│       │   └── Description: Contains reusable application hooks
│       └── components/
│           └── Description: Contains reusable UI components
├── public/
│   ├── Description: Contains public assets and reusable SVG artwork
│   ├── notebook-paper.png
│   │   └── Description: Notebook background image used by the notebook editor
│   └── svg/
│       └── Description: Contains SVG React components used by the app
├── README.md
│   └── Description: Project documentation
└── package.json
    └── Description: Project metadata, scripts, and dependencies
```

## Design Pattern
> Compound Components

<!-- END:nextjs-agent-rules -->

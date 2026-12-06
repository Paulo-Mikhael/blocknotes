# BlockNotes — Project Rules & Implementation Guidelines

You are working on **BlockNotes**, a Next.js application. Follow these rules strictly for every task and implementation.

## 1. Pre-Implementation Checklist (Mandatory)
Before writing or modifying any code, always:
1. **Inspect Project Structure:** Review the existing folders and files to ensure new code matches the project's architecture, naming conventions, and patterns.
2. **Inspect Theme Variables:** Read `app/globals.css` and use the existing CSS variables / design tokens rather than hardcoding colors, spacing, or typography.

## 2. Architecture & Component Rules
- **Compound Component Pattern:** Design and refactor multi-part UI elements using the Compound Component pattern (sharing state implicitly via React Context and exposing composable sub-components like `Component.Header`, `Component.Item`, etc.) rather than passing bloated prop lists.
- **Single Component per Page:** Page files (`page.tsx` / `page.jsx`) must export **only one** component (the page itself). Extract any additional or helper components into a dedicated `UI/` folder.

## 3. UI, Routing & Assets Standards
- **Navigation:** Always use Next.js `<Link />` (`next/link`) for internal navigation—never use raw `<a>` tags.
- **Interactive Buttons:** Every `<button>` or button-like interactive element must include the `cursor-pointer` Tailwind CSS class.
- **SVG Assets:** Store all SVG files inside `public/svg/{svg-name}/` using clean, consistent naming.

## Design Pattern

### Core Rules for Compound Components
1. **Shared Implicit State:** Use React Context (or a well-scoped state provider) inside the parent component so child components can read/update shared state without manual prop drilling.
2. **Composable Sub-components:** Break complex UI into focused sub-components (e.g., `Root`, `Trigger`, `List`, `Item`, `Panel`) attached to the main component or exported cleanly as a cohesive API.
3. **Flexible Layout & Ordering:** Allow consumers to arrange, wrap, or omit sub-components freely without forcing rigid config objects or bloated prop lists.
4. **Clear Error Boundaries / Context Guards:** Throw a descriptive error if a sub-component is rendered outside its parent provider.
5. **TypeScript Ergonomics:** Properly type the context, sub-components, and component props so autocomplete and inference work seamlessly.

### ❌ Incorrect Example (Prop Explosion & Rigid Structure)
Avoid passing dozens of props or configuration arrays/objects to control every piece of UI and behavior:

```tsx
// BAD: Too many props, inflexible layout, hard to extend
interface TabsProps {
  items: { id: string; label: string; content: React.ReactNode; disabled?: boolean }[];
  activeId: string;
  onChange: (id: string) => void;
  orientation?: "horizontal" | "vertical";
  showIcons?: boolean;
  headerClassName?: string;
  panelClassName?: string;
}

export function Tabs({ items, activeId, onChange, orientation = "horizontal" }: TabsProps) {
  return (
    <div className={orientation === "vertical" ? "flex gap-4" : "flex flex-col"}>
      <div role="tablist">
        {items.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={item.id === activeId}
            disabled={item.disabled}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div>
        {items.map((item) =>
          item.id === activeId ? <div key={item.id}>{item.content}</div> : null
        )}
      </div>
    </div>
  );
}
```

### ✅ Correct Example (Compound Components with Shared Context)
Share state implicitly via context and let the consumer compose sub-components naturally:

```tsx
import React, { createContext, useContext, useState } from "react";

interface TabsContextValue {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const TabsContext = createContext<TabsContextValue null |>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error("Tabs compound components must be used within <Tabs>");
  }
  return ctx;
}

interface TabsProps {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

function TabsRoot({ defaultValue, value, onValueChange, children }: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const activeTab = value ?? internalValue;

  const setActiveTab = (next: string) => {
    if (value === undefined) {
      setInternalValue(next);
    }
    onValueChange?.(next);
  };

  return (
    <TabsContext.Provider activeTab, setActiveTab value="{{">
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

function TabsList({ children }: { children: React.ReactNode }) {
  return <div role="tablist">{children}</div>;
}

function TabsTrigger({ value, children }: { value: string; children: React.ReactNode }) {
  const { activeTab, setActiveTab } = useTabsContext();
  const isSelected = activeTab === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isSelected}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
}

function TabsContent({ value, children }: { value: string; children: React.ReactNode }) {
  const { activeTab } = useTabsContext();
  if (activeTab !== value) return null;
  return <div role="tabpanel">{children}</div>;
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
});

// Usage: Flexible composition without prop bloat
export function ExampleUsage() {
  return (
    <Tabs defaultValue="account">
      <Tabs.List>
        <Tabs.Trigger value="account">Account</Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="account">Account settings content</Tabs.Content>
      <Tabs.Content value="billing">Billing details content</Tabs.Content>
    </Tabs>
  );
}
```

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

# CLAUDE.md - AI Assistant Guide

> **Last Updated**: 2025-11-18
> **Project**: Oxford Blue Showcase
> **Purpose**: Comprehensive guide for AI assistants working with this codebase

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Development Workflow](#development-workflow)
5. [Code Conventions](#code-conventions)
6. [Database Guidelines](#database-guidelines)
7. [Internationalization](#internationalization)
8. [Styling & Theming](#styling--theming)
9. [Common Tasks](#common-tasks)
10. [Key Files Reference](#key-files-reference)
11. [Important Gotchas](#important-gotchas)

---

## 🎯 Project Overview

### Identity
- **Project Name**: Oxford Blue Showcase
- **Purpose**: Academic website for Dr. Rey-Sheng Her showcasing publications, events, and research
- **Repository**: https://github.com/KaelLim/oxford-blue-showcase.git
- **Framework**: **Vite + React 18 + TypeScript** (NOT Next.js - this is a Vite-based SPA)
- **Deployment**: Vercel/Netlify ready

### Key Features
- ✅ Multilingual support (Traditional Chinese + English)
- ✅ Academic publications management
- ✅ Event registration system
- ✅ Contact forms with database persistence
- ✅ Modern UI with 49+ shadcn/ui components
- ✅ Supabase backend with PostgreSQL
- ✅ Responsive design with mobile-first approach
- ✅ Dark mode support

---

## 🛠 Tech Stack

### Core Framework
```json
{
  "buildTool": "Vite 5.4.19",
  "framework": "React 18.3.1",
  "language": "TypeScript 5.8.3",
  "routing": "React Router DOM 6.30.1"
}
```

### UI & Styling
- **CSS Framework**: Tailwind CSS 3.4.17 with custom design system
- **Component Library**: shadcn/ui (49 Radix UI components)
- **Icons**: lucide-react 0.462.0
- **Theme**: next-themes 0.3.0 (dark mode)
- **Animations**: tailwindcss-animate + custom keyframes

### Backend & State
- **Database**: Supabase (PostgreSQL)
- **DB Client**: @supabase/supabase-js 2.57.0
- **State Management**: TanStack React Query 5.83.0
- **Form Library**: React Hook Form 7.62.0 + Zod 3.25.76

### Internationalization
- **i18n Library**: i18next 25.5.0 + react-i18next 15.7.3
- **Languages**: Chinese (Traditional, default) and English
- **Storage**: localStorage for language preference

### Development Tools
- **Compiler**: React SWC (fast refresh)
- **Linter**: ESLint 9 with flat config
- **Type Checking**: TypeScript (strict mode disabled)
- **Package Manager**: npm (bun.lockb also present)

---

## 📁 Project Structure

```
/home/user/oxford-blue-showcase/
├── src/
│   ├── App.tsx                      # Main app with routing setup
│   ├── main.tsx                     # Entry point (React + i18n init)
│   ├── index.css                    # Design system + Tailwind base
│   │
│   ├── components/                  # Feature components
│   │   ├── ui/                      # 49 shadcn/ui components (4,819 LOC)
│   │   ├── Header.tsx               # Sticky navigation with i18n
│   │   ├── Hero.tsx                 # Landing hero section
│   │   ├── About.tsx                # About section
│   │   ├── Contact.tsx              # Contact form
│   │   ├── Publications.tsx         # Publications display
│   │   ├── NewsEvents.tsx           # Events listing
│   │   ├── MediaVideo.tsx           # Video content
│   │   ├── EventRegistration.tsx    # Event signup
│   │   ├── Footer.tsx               # Footer component
│   │   └── LanguageSwitcher.tsx     # Language toggle
│   │
│   ├── pages/                       # Route pages
│   │   ├── Index.tsx                # Home page (composition)
│   │   ├── About.tsx                # About page
│   │   ├── Publications.tsx         # Publications page
│   │   └── NotFound.tsx             # 404 page
│   │
│   ├── hooks/                       # Custom React hooks
│   │   ├── use-mobile.tsx           # Responsive breakpoint hook
│   │   └── use-toast.ts             # Toast notifications hook
│   │
│   ├── lib/                         # Utilities
│   │   └── utils.ts                 # cn() for class merging
│   │
│   ├── utils/                       # Business logic
│   │   ├── supabase.ts              # Supabase client + DB types
│   │   └── csvTranslationLoader.ts  # CSV translation loader
│   │
│   ├── i18n/                        # Internationalization
│   │   └── i18n.ts                  # i18next config with zh/en
│   │
│   └── assets/                      # Static assets
│
├── public/
│   ├── locales/
│   │   └── translations.csv         # Alternative translation source
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
│
├── Configuration Files
│   ├── vite.config.ts               # Vite config with @ alias
│   ├── tsconfig.json                # Root TS config
│   ├── tsconfig.app.json            # App TS config
│   ├── tsconfig.node.json           # Node TS config
│   ├── tailwind.config.ts           # Tailwind + design tokens
│   ├── postcss.config.js            # PostCSS config
│   ├── eslint.config.js             # ESLint 9 flat config
│   ├── components.json              # shadcn/ui configuration
│   └── .env                         # Supabase credentials
│
├── Database Files
│   ├── supabase-schema.sql          # Base database schema
│   ├── supabase-events-schema.sql   # Events schema
│   ├── execute-schema.sql           # Combined schema execution
│   ├── setup-database.js            # Database setup script
│   └── database-setup.md            # Setup instructions (Chinese)
│
└── Documentation
    ├── README.md                    # Project readme
    ├── database-setup.md            # Database setup guide
    └── CLAUDE.md                    # This file
```

---

## 🔄 Development Workflow

### Available Scripts

```bash
npm run dev          # Start dev server on localhost:8080
npm run build        # Production build
npm run build:dev    # Development build
npm run lint         # Run ESLint
npm run preview      # Preview production build
```

### Git Workflow

**Current Branch**: `claude/claude-md-mi3ue3xdl2it0yh2-01Peep4KfvKQ8q6Yov4M2czW`

**Branch Rules**:
- Always develop on the designated `claude/*` branch
- Branch names must start with `claude/` and end with matching session ID
- Push with: `git push -u origin <branch-name>`
- Retry up to 4 times with exponential backoff on network failures

**Commit Guidelines**:
- Write descriptive commit messages (1-2 sentences)
- Follow existing commit style (see `git log`)
- Focus on the "why" rather than the "what"
- NEVER commit secrets (.env, credentials, etc.)
- Use heredoc for multi-line commit messages

### Environment Setup

**Required Environment Variables** (`.env`):
```env
VITE_SUPABASE_URL=https://ljlrpgayuijivplmjuge.supabase.co
VITE_SUPABASE_ANON_KEY=<anon_key>
SUPABASE_SERVICE_ROLE_KEY=<service_role_key>
DATABASE_URL=postgresql://postgres:[password]@db.ljlrpgayuijivplmjuge.supabase.co:5432/postgres
```

---

## 📏 Code Conventions

### Import Paths
**ALWAYS use the `@/` alias for src imports**:

```typescript
// ✅ CORRECT
import { Button } from "@/components/ui/button";
import { supabase } from "@/utils/supabase";

// ❌ WRONG
import { Button } from "../components/ui/button";
import { supabase } from "./utils/supabase";
```

### Component Structure
- Use **functional components** with TypeScript
- Export as default for pages, named for utilities
- Define prop types with TypeScript interfaces

```typescript
// Example component structure
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

interface MyComponentProps {
  title: string;
  onAction?: () => void;
}

const MyComponent = ({ title, onAction }: MyComponentProps) => {
  const { t } = useTranslation();

  return (
    <div className="professional-section">
      <h2>{t('section.title')}</h2>
      <Button onClick={onAction}>{title}</Button>
    </div>
  );
};

export default MyComponent;
```

### Routing Patterns
- **Pages**: Use React Router `<Link>` for navigation
- **Sections**: Use anchor links with smooth scrolling
- **Route definitions**: Add in `/home/user/oxford-blue-showcase/src/App.tsx`

```typescript
// Add routes BEFORE the catch-all "*" route
<Route path="/new-page" element={<NewPage />} />
{/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
<Route path="*" element={<NotFound />} />
```

### State Management
- **Server State**: React Query for data fetching
- **Form State**: React Hook Form with Zod validation
- **UI State**: useState/useReducer hooks
- **Theme State**: next-themes

```typescript
// Example: React Query usage
const { data: events, isLoading } = useQuery({
  queryKey: ['events'],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: false });

    if (error) throw error;
    return data;
  }
});
```

---

## 🗄 Database Guidelines

### Schema Overview

**5 Main Tables**:
1. `publications` - Academic publications
2. `events` - Academic events/lectures
3. `event_registrations` - Event signups
4. `contacts` - Contact form submissions
5. `comments` - Page comments (with moderation)

### Database Types

**Location**: `/home/user/oxford-blue-showcase/src/utils/supabase.ts`

Always import and use TypeScript types from this file:

```typescript
import { supabase, type Database } from "@/utils/supabase";

type Event = Database['public']['Tables']['events']['Row'];
type EventInsert = Database['public']['Tables']['events']['Insert'];
```

### Query Patterns

**Read data**:
```typescript
const { data, error } = await supabase
  .from('events')
  .select('*')
  .eq('status', 'active')
  .order('event_date', { ascending: false });
```

**Insert data**:
```typescript
const { data, error } = await supabase
  .from('contacts')
  .insert({
    name: 'John Doe',
    email: 'john@example.com',
    message: 'Hello!'
  })
  .select()
  .single();
```

**Update data**:
```typescript
const { error } = await supabase
  .from('events')
  .update({ status: 'completed' })
  .eq('id', eventId);
```

### Row Level Security (RLS)
- RLS is **enabled** on all tables
- Public read access is configured
- Insert/update requires authentication (service role)

---

## 🌐 Internationalization

### Translation Usage

**ALWAYS wrap user-facing text with `t()` function**:

```typescript
import { useTranslation } from "react-i18next";

const MyComponent = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t('hero.title')}</h1>
      <p>{t('hero.subtitle')}</p>
      <button>{t('common.submit')}</button>
    </div>
  );
};
```

### Translation Keys Structure

**Location**: `/home/user/oxford-blue-showcase/src/i18n/i18n.ts`

```javascript
resources = {
  zh: { translation: { ... } },
  en: { translation: { ... } }
}

// Key structure:
t('nav.about')           // Navigation items
t('hero.title')          // Hero section
t('events.upcoming')     // Events section
t('pub.featured')        // Publications
t('contact.email')       // Contact info
t('common.loading')      // Common UI elements
```

### Adding New Translations

1. Open `/home/user/oxford-blue-showcase/src/i18n/i18n.ts`
2. Add keys to BOTH `zh` and `en` objects
3. Use descriptive, hierarchical key names
4. Test language switching

```javascript
// Example: Adding new section
const resources = {
  zh: {
    translation: {
      research: {
        title: '研究領域',
        subtitle: '學術研究與專長'
      }
    }
  },
  en: {
    translation: {
      research: {
        title: 'Research Areas',
        subtitle: 'Academic Research & Expertise'
      }
    }
  }
};
```

### Language Switching

Language preference is saved in `localStorage` as `preferredLanguage`.

```typescript
// Get current language
import { useTranslation } from "react-i18next";
const { i18n } = useTranslation();
const currentLang = i18n.language; // 'zh' or 'en'

// Change language
i18n.changeLanguage('en');
```

---

## 🎨 Styling & Theming

### Design System

**Color Palette** (Oxford University-inspired):
```css
--oxford-blue: 212 100% 12%        /* Primary brand color */
--oxford-blue-light: 212 80% 25%
--oxford-blue-dark: 212 100% 8%
--oxford-blue-muted: 212 40% 30%
--oxford-cream: 42 28% 98%         /* Background */
--oxford-gold: 45 88% 52%          /* Accent color */
--oxford-parchment: 42 18% 92%
--oxford-stone: 20 12% 85%
--oxford-charcoal: 210 15% 25%
```

**Typography**:
```css
--font-display: "Playfair Display"  /* Headings */
--font-modern: "Inter"               /* Body text */
--font-academic: "Crimson Pro"       /* Serif */
```

### Custom CSS Classes

**Location**: `/home/user/oxford-blue-showcase/src/index.css`

```css
.academic-hero        /* Hero sections with gradient */
.academic-card        /* Cards with hover effects */
.professional-section /* Section spacing */
.glass-morphism       /* Glassmorphism effect */
.professional-button  /* Buttons with shimmer */
.text-gradient        /* Animated gradient text */
```

### Tailwind Usage

**Prefer Tailwind utility classes**:
```tsx
<div className="professional-section bg-oxford-cream">
  <h2 className="font-display text-4xl text-oxford-blue">
    {t('section.title')}
  </h2>
  <div className="academic-card shadow-elegant">
    {/* Card content */}
  </div>
</div>
```

**Merge classes with `cn()` utility**:
```typescript
import { cn } from "@/lib/utils";

<div className={cn(
  "base-classes",
  isActive && "active-classes",
  className // Allow prop override
)} />
```

### Responsive Design

**Breakpoints**:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1400px (custom)

**Use `use-mobile` hook for responsive logic**:
```typescript
import { useIsMobile } from "@/hooks/use-mobile";

const MyComponent = () => {
  const isMobile = useIsMobile();

  return (
    <div className={isMobile ? "flex-col" : "flex-row"}>
      {/* Responsive content */}
    </div>
  );
};
```

### Dark Mode

Dark mode is supported via `next-themes`:
```typescript
import { useTheme } from "next-themes";

const { theme, setTheme } = useTheme();
// theme: 'light' | 'dark' | 'system'
```

---

## 🔧 Common Tasks

### 1. Adding a New Page

**Steps**:
1. Create page component in `/home/user/oxford-blue-showcase/src/pages/NewPage.tsx`
2. Add route in `/home/user/oxford-blue-showcase/src/App.tsx` (before `*` route)
3. Add navigation link in `/home/user/oxford-blue-showcase/src/components/Header.tsx`
4. Add translations in `/home/user/oxford-blue-showcase/src/i18n/i18n.ts`

```typescript
// 1. NewPage.tsx
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";

const NewPage = () => {
  const { t } = useTranslation();

  return (
    <>
      <Header />
      <main className="professional-section">
        <h1>{t('newpage.title')}</h1>
      </main>
      <Footer />
    </>
  );
};

export default NewPage;

// 2. App.tsx
<Route path="/new-page" element={<NewPage />} />

// 3. Header.tsx
<Link to="/new-page">{t('nav.newpage')}</Link>

// 4. i18n.ts
nav: {
  newpage: '新頁面', // zh
  newpage: 'New Page' // en
}
```

### 2. Adding a New shadcn/ui Component

**Use the component directly from `/home/user/oxford-blue-showcase/src/components/ui/`**:

```typescript
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";

// 49 components available - check the ui/ directory
```

### 3. Adding Database Queries

**Pattern**:
```typescript
import { supabase } from "@/utils/supabase";
import { useQuery, useMutation } from "@tanstack/react-query";

// Fetch data
const { data, isLoading, error } = useQuery({
  queryKey: ['table-name'],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('table_name')
      .select('*');

    if (error) throw error;
    return data;
  }
});

// Insert data
const mutation = useMutation({
  mutationFn: async (newData) => {
    const { data, error } = await supabase
      .from('table_name')
      .insert(newData)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['table-name'] });
  }
});
```

### 4. Creating Forms with Validation

**Pattern**:
```typescript
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
});

const MyForm = () => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const onSubmit = async (values) => {
    // Handle submission
    console.log(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
};
```

### 5. Adding Toast Notifications

**Pattern**:
```typescript
import { useToast } from "@/hooks/use-toast";

const MyComponent = () => {
  const { toast } = useToast();

  const handleAction = () => {
    toast({
      title: "Success",
      description: "Action completed successfully",
    });
  };

  return <button onClick={handleAction}>Click Me</button>;
};
```

### 6. Working with Bilingual Database Fields

Many tables have `_zh` and `_en` field suffixes:

```typescript
import { useTranslation } from "react-i18next";

const EventCard = ({ event }) => {
  const { i18n } = useTranslation();
  const lang = i18n.language; // 'zh' or 'en'

  // Access language-specific fields
  const title = event[`title_${lang}`];
  const description = event[`description_${lang}`];

  return (
    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};
```

---

## 📚 Key Files Reference

### When Working On...

**Routing/Navigation**:
- `/home/user/oxford-blue-showcase/src/App.tsx` - Route definitions
- `/home/user/oxford-blue-showcase/src/components/Header.tsx` - Navigation links

**Styling/Design**:
- `/home/user/oxford-blue-showcase/src/index.css` - Design system
- `/home/user/oxford-blue-showcase/tailwind.config.ts` - Tailwind config
- `/home/user/oxford-blue-showcase/src/components/ui/` - UI components

**Translations**:
- `/home/user/oxford-blue-showcase/src/i18n/i18n.ts` - All translation keys

**Database**:
- `/home/user/oxford-blue-showcase/src/utils/supabase.ts` - Client + types
- `supabase-schema.sql` - Database schema
- `supabase-events-schema.sql` - Events schema

**Configuration**:
- `/home/user/oxford-blue-showcase/vite.config.ts` - Build config
- `/home/user/oxford-blue-showcase/tsconfig.json` - TypeScript config
- `/home/user/oxford-blue-showcase/.env` - Environment variables

**Entry Points**:
- `/home/user/oxford-blue-showcase/src/main.tsx` - React + i18n initialization
- `/home/user/oxford-blue-showcase/src/App.tsx` - App with routing
- `/home/user/oxford-blue-showcase/index.html` - HTML entry

---

## ⚠️ Important Gotchas

### 1. This is NOT Next.js
- This is a **Vite + React SPA**, not Next.js
- Use React Router, not Next.js App Router
- No server-side rendering or API routes
- Client-side routing only

### 2. Path Aliases
- **ALWAYS use `@/` for src imports**
- Configured in `/home/user/oxford-blue-showcase/vite.config.ts`
- TypeScript recognizes it via `tsconfig.json`

### 3. TypeScript Strict Mode
- `strict: false` in TypeScript config
- Some type checking is relaxed
- Still use proper types for clarity

### 4. Database Access
- Supabase client is configured in `/home/user/oxford-blue-showcase/src/utils/supabase.ts`
- **Always import from this file**: `import { supabase } from "@/utils/supabase"`
- RLS is enabled - respect security policies

### 5. Translation Keys
- All translation keys are in `/home/user/oxford-blue-showcase/src/i18n/i18n.ts` (static)
- **Not loaded from CSV** (csvTranslationLoader exists but not used)
- Must update BOTH `zh` and `en` objects

### 6. Language Preference
- Stored in `localStorage` as `preferredLanguage`
- Default is `zh` (Traditional Chinese)
- Automatically saved on language change

### 7. Bilingual Database Fields
- Many tables use `field_zh` and `field_en` pattern
- Examples: `title_zh`, `title_en`, `description_zh`, `description_en`
- Always handle both languages when displaying content

### 8. Component Library
- **49 shadcn/ui components** already installed in `/home/user/oxford-blue-showcase/src/components/ui/`
- Don't reinstall - just import and use
- Based on Radix UI primitives

### 9. Dev Server Port
- Runs on **port 8080** (not 5173 or 3000)
- Configured in `/home/user/oxford-blue-showcase/vite.config.ts`
- `http://localhost:8080`

### 10. Build Commands
- `npm run build` - Production build
- `npm run build:dev` - Development build (different Vite mode)
- Preview with `npm run preview`

### 11. Environment Variables
- Must prefix with `VITE_` to expose to client
- Example: `VITE_SUPABASE_URL` (accessible)
- Example: `SUPABASE_SERVICE_ROLE_KEY` (server-only, not accessible in browser)

### 12. Git Branch Naming
- Must start with `claude/` for successful pushes
- Must end with matching session ID
- Push will fail with 403 if branch name doesn't match pattern

---

## 🚀 Quick Start Checklist for AI Assistants

When starting work on this project:

- [ ] Verify you're on the correct git branch (`claude/claude-md-mi3ue3xdl2it0yh2-01Peep4KfvKQ8q6Yov4M2czW`)
- [ ] Understand this is **Vite + React**, not Next.js
- [ ] Use `@/` for all src imports
- [ ] Wrap user-facing text with `t()` function
- [ ] Add translations to BOTH `zh` and `en` objects
- [ ] Use TypeScript types from `/home/user/oxford-blue-showcase/src/utils/supabase.ts` for database queries
- [ ] Import UI components from `@/components/ui/`
- [ ] Use Tailwind classes + custom CSS classes from design system
- [ ] Test on `localhost:8080`, not other ports
- [ ] Handle bilingual database fields (`field_zh` / `field_en`)

---

## 📖 Additional Resources

- **README.md**: Project overview and setup instructions
- **database-setup.md**: Database schema setup guide (Chinese)
- **package.json**: Full list of dependencies and scripts
- **shadcn/ui docs**: https://ui.shadcn.com/
- **Supabase docs**: https://supabase.com/docs
- **React Router docs**: https://reactrouter.com/
- **TanStack Query docs**: https://tanstack.com/query/latest

---

## 🔄 Maintenance Notes

**When updating this file**:
1. Update the "Last Updated" date at the top
2. Keep all file paths absolute (`/home/user/oxford-blue-showcase/...`)
3. Verify all code examples are tested and working
4. Update schema documentation if database changes
5. Add new sections as the project evolves

**This file should be updated when**:
- New major features are added
- Database schema changes
- New conventions are established
- Tech stack dependencies are upgraded
- Project structure changes significantly

---

**Version**: 1.0.0
**Maintained by**: AI Assistants working with this codebase
**Questions?**: Refer to README.md or explore the codebase structure above

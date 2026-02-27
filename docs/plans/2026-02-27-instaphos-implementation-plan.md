# InstaPhos Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a Carvex-inspired modern website for InstaPhos phosphating products, targeting powder coating shop owners, with Next.js 15 + Tailwind CSS v4 + Framer Motion.

**Architecture:** Next.js App Router with static generation. Homepage is a single scrollable page composed of section components. Blog posts are MDX files. Product data lives in a TypeScript data file. No backend — purely static site with a Google Maps embed and mailto/WhatsApp links for contact.

**Tech Stack:** Next.js 15 (App Router), Tailwind CSS v4, Framer Motion, MDX (next-mdx-remote or @next/mdx), Lucide React icons, Plus Jakarta Sans font, Vercel deployment.

**Design reference:** `docs/plans/2026-02-27-instaphos-website-design.md`

---

## Phase 1: Project Scaffolding & Foundation

### Task 1: Initialize Next.js Project

**Files:**
- Create: entire Next.js project scaffold in `/Users/rahul/Projects/mhrv/`

**Step 1: Scaffold Next.js with Tailwind**

```bash
cd /Users/rahul/Projects/mhrv
npx create-next-app@latest . --typescript --tailwind --app --src-dir --eslint --no-turbopack --import-alias "@/*"
```

Accept defaults. This creates the App Router project with Tailwind CSS already configured.

**Step 2: Install additional dependencies**

```bash
npm install framer-motion lucide-react next-mdx-remote gray-matter reading-time
```

**Step 3: Verify dev server starts**

```bash
npm run dev
```

Expected: Dev server starts on localhost:3000, default Next.js page renders.

**Step 4: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js 15 project with Tailwind, Framer Motion, MDX deps"
```

---

### Task 2: Configure Tailwind Theme & Global Styles

**Files:**
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.ts`
- Modify: `src/app/layout.tsx`

**Step 1: Update Tailwind config with InstaPhos design tokens**

In `tailwind.config.ts`, extend the theme with:
- Colors: `dark: '#0B0F19'`, `light: '#F8FAFC'`, `accent: '#0066FF'`, `accent-green: '#00D4AA'`, `muted: '#94A3B8'`, `muted-dark: '#475569'`
- Font family: `sans: ['Plus Jakarta Sans', ...defaultTheme.fontFamily.sans]`
- Border radius, spacing extensions as needed

**Step 2: Update globals.css**

- Import Plus Jakarta Sans from Google Fonts (via `@import url(...)` or next/font)
- Set base body styles: `bg-dark text-white` default
- Add smooth scrolling: `html { scroll-behavior: smooth; }`
- Add a custom gradient utility class for the blue-to-green gradient

**Step 3: Update layout.tsx**

- Import Plus Jakarta Sans via `next/font/google`
- Apply font class to `<html>` tag
- Set metadata: title "InstaPhos — Instant Phosphating for Powder Coating", description
- Add basic viewport meta

**Step 4: Verify styles load**

```bash
npm run dev
```

Expected: Page renders with dark background and Plus Jakarta Sans font.

**Step 5: Commit**

```bash
git add tailwind.config.ts src/app/globals.css src/app/layout.tsx
git commit -m "feat: configure Tailwind theme with InstaPhos design tokens and typography"
```

---

### Task 3: Create Product & Company Data Files

**Files:**
- Create: `src/data/products.ts`
- Create: `src/data/company.ts`
- Create: `src/data/testimonials.ts`
- Create: `src/data/clients.ts`

**Step 1: Create product data**

`src/data/products.ts` — Export a `products` array with typed objects for all 9 products. Each product has:
- `slug`, `name`, `tagline`, `description`, `methods` (array: 'brushing' | 'dipping' | 'wiping' | 'spraying'), `metals` (array: 'MS' | 'SS' | 'AL' | 'Cast Iron'), `mixRatio`, `isHero` (boolean — true for 3-in-1 Excel and Supreme), `category` ('3-in-1' | 'eco' | 'specialty'), `color` (for card accent)

Populate all 9 products from the design doc. Include `treatmentSchedule` as string[] (step-by-step instructions from the PDF).

**Step 2: Create company data**

`src/data/company.ts` — Export company constants: name, brand, address, phone, mobile, email, mapCoords (lat/lng for Kannur: 11.7480, 75.4890), stats (years, clients, reach), certifications array.

**Step 3: Create testimonial placeholders**

`src/data/testimonials.ts` — Export 5 placeholder testimonials. Each: `name`, `company`, `location`, `quote`, `avatar` (placeholder path).

**Step 4: Create client placeholders**

`src/data/clients.ts` — Export 10 placeholder client entries. Each: `name`, `logo` (placeholder path).

**Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: add product catalog, company info, and placeholder testimonial/client data"
```

---

## Phase 2: Shared Components

### Task 4: Build Navbar Component

**Files:**
- Create: `src/components/Navbar.tsx`

**Step 1: Build the Navbar**

Responsive sticky navbar:
- Transparent background initially, becomes `bg-dark/80 backdrop-blur-xl` on scroll (use a `useEffect` with `scroll` event listener and state)
- Left: InstaPhos text logo (bold, white, with accent color on "Phos")
- Center: nav links — Products, How It Works, About, Blog, Contact — each scrolls to section ID on homepage, links to pages on other pages
- Right: WhatsApp CTA button with green gradient background and phone icon
- Mobile: hamburger icon, slide-out menu with Framer Motion `AnimatePresence`
- Use `lucide-react` for icons (Menu, X, Phone, MessageCircle)

**Step 2: Add Navbar to layout.tsx**

Import and render `<Navbar />` in `src/app/layout.tsx` above `{children}`.

**Step 3: Verify**

```bash
npm run dev
```

Expected: Sticky navbar renders, transparent on top, solid on scroll, mobile hamburger works.

**Step 4: Commit**

```bash
git add src/components/Navbar.tsx src/app/layout.tsx
git commit -m "feat: add responsive sticky navbar with scroll-aware transparency"
```

---

### Task 5: Build Footer Component

**Files:**
- Create: `src/components/Footer.tsx`

**Step 1: Build the Footer**

Dark section (`bg-dark` or slightly lighter `bg-[#0D1117]`) with:
- Top: InstaPhos logo + short tagline
- 4-column grid (responsive): Quick Links, Products, Contact Info, Social
- Contact column: full address, phone/mobile as clickable `tel:` links, email as `mailto:`
- Bottom bar: "Manufactured by MHRV Enterprises" | Copyright 2026
- Social links as icon placeholders (Facebook, Instagram, LinkedIn, YouTube)

**Step 2: Add Footer to layout.tsx**

Render `<Footer />` below `{children}` in layout.

**Step 3: Verify and commit**

```bash
git add src/components/Footer.tsx src/app/layout.tsx
git commit -m "feat: add footer with contact info, nav links, and social icons"
```

---

### Task 6: Build Reusable UI Components

**Files:**
- Create: `src/components/ui/SectionWrapper.tsx`
- Create: `src/components/ui/SectionHeading.tsx`
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Badge.tsx`
- Create: `src/components/ui/Card.tsx`
- Create: `src/components/ui/AnimateOnScroll.tsx`
- Create: `src/components/ui/PlaceholderImage.tsx`
- Create: `src/components/WhatsAppFloat.tsx`

**Step 1: SectionWrapper**

Wraps each homepage section. Props: `id`, `dark` (boolean), `className`. Applies appropriate bg color, max-width container, and vertical padding (py-20 lg:py-32).

**Step 2: SectionHeading**

Section title component. Props: `label` (small uppercase badge text), `title`, `description`. The label renders as a small pill/badge with gradient border. Title is large and bold. Description is muted text.

**Step 3: Button**

Props: `variant` ('primary' | 'secondary' | 'ghost'), `size`, `href`, `icon`. Primary: gradient blue-to-green bg. Secondary: white/transparent border outline. Ghost: text only with hover underline. All have rounded-xl, px-6 py-3 sizing, hover/active states with Framer Motion `whileHover`/`whileTap`.

**Step 4: Badge**

Small pill component for product method/metal badges. Props: `variant` ('method' | 'metal'), `children`. Method badges: outline style. Metal badges: filled subtle bg.

**Step 5: Card**

Generic card with dark glass-morphism style: `bg-white/5 backdrop-blur border border-white/10 rounded-2xl`. Props: `children`, `className`, `hover` (boolean — adds hover:scale and glow).

**Step 6: AnimateOnScroll**

Wraps children in Framer Motion `motion.div` with `whileInView` animation (fade-in-up). Uses `useInView` with `once: true`. Props: `delay`, `direction` ('up' | 'left' | 'right'), `children`.

**Step 7: PlaceholderImage**

Renders a colored rectangle with an icon and label text as a placeholder for real images. Props: `label`, `aspectRatio`, `className`. Uses a subtle gradient bg with a Camera or Image icon from Lucide.

**Step 8: WhatsAppFloat**

Floating WhatsApp button, fixed bottom-right. Green circle with WhatsApp icon (MessageCircle from Lucide). Links to `https://wa.me/919446262229`. Subtle pulse animation. Always visible.

Add `<WhatsAppFloat />` to `layout.tsx`.

**Step 9: Commit**

```bash
git add src/components/
git commit -m "feat: add reusable UI components — buttons, cards, badges, scroll animations, placeholders"
```

---

## Phase 3: Homepage Sections

### Task 7: Hero Section

**Files:**
- Create: `src/components/sections/Hero.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build Hero**

Full viewport height (`min-h-screen`) dark section:
- Animated gradient mesh background using CSS radial gradients with subtle animation (or a `<canvas>` gradient — CSS is fine for v1)
- Content centered vertically:
  - Small badge: "Revolutionary Metal Pretreatment"
  - Main headline: `"Instant Phosphating."` on first line, `"Zero Compromise."` on second. Very large (text-5xl md:text-7xl lg:text-8xl), font-extrabold, with "Phosphating" having a gradient text effect (blue-to-green)
  - Subtext: "The 3-in-1 solution that degreases, derusts, and phosphates in a single step. No tanks. No heat. No effluents."
  - Two buttons: WhatsApp CTA (primary gradient) + "Explore Products" (secondary outline, scrolls to #products)
- Stats bar at bottom of hero: 3 stat cards in a row — "15+ Years", "500+ Clients", "Pan-India Reach" — with subtle glass-morphism card style

**Step 2: Wire into page.tsx**

Replace default content in `src/app/page.tsx` with `<Hero />`.

**Step 3: Verify and commit**

```bash
git add src/components/sections/Hero.tsx src/app/page.tsx
git commit -m "feat: add hero section with animated gradient, stats bar, and CTAs"
```

---

### Task 8: Problem-Solution Section

**Files:**
- Create: `src/components/sections/ProblemSolution.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build ProblemSolution**

Light section (`bg-light`):
- SectionHeading: label "The Challenge", title "Traditional Phosphating is Broken", description about the old multi-tank process
- Two-column layout (stacks on mobile):
  - Left column "The Old Way": Red-tinted card listing pain points of 7-tank process (7+ tanks, heating required, complex chemistry, effluent disposal, huge floor space, high capital cost). Each item with an X icon in red.
  - Right column "The InstaPhos Way": Green/blue-tinted card listing benefits (single product, room temperature, no tanks needed, zero effluents, brush/dip/wipe, minutes not hours). Each item with a Check icon in green.

**Step 2: Add to page.tsx after Hero**

**Step 3: Commit**

```bash
git add src/components/sections/ProblemSolution.tsx src/app/page.tsx
git commit -m "feat: add problem-solution comparison section"
```

---

### Task 9: Products Section

**Files:**
- Create: `src/components/sections/Products.tsx`
- Create: `src/components/ProductCard.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build ProductCard**

Card component for a single product. Props: product data object. Renders:
- PlaceholderImage for product photo (aspect-ratio 4:3)
- Product name (bold)
- Tagline (muted text)
- Row of method badges (Brushing, Dipping, Wiping)
- Row of metal badges (MS, SS, AL)
- "Learn More" link to `/products/${slug}`
- Hover: subtle scale-up and glow via Framer Motion

**Step 2: Build Products section**

Dark section:
- SectionHeading: label "Our Products", title "Engineered for Every Process", description
- Hero product spotlight: 3-in-1 Excel gets a large, prominent card spanning full width with more detail (description, key specs, larger placeholder image, CTA button)
- Below: responsive grid (2 cols mobile, 3 cols desktop) of ProductCards for remaining products
- Import product data from `src/data/products.ts`

**Step 3: Add to page.tsx**

**Step 4: Commit**

```bash
git add src/components/sections/Products.tsx src/components/ProductCard.tsx src/app/page.tsx
git commit -m "feat: add products section with hero spotlight and product grid"
```

---

### Task 10: How It Works Section

**Files:**
- Create: `src/components/sections/HowItWorks.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build HowItWorks**

Light section:
- SectionHeading: label "Simple Process", title "Three Steps to Perfect Adhesion"
- 3 step cards in a horizontal row (stacks vertically on mobile):
  - Step 1: "Clean" — icon: Droplets — "Wash the surface free of dirt, oil, and loose rust with water"
  - Step 2: "Apply" — icon: Paintbrush — "Brush, dip, or wipe InstaPhos onto the metal surface. Wait 3-5 minutes."
  - Step 3: "Coat" — icon: Shield — "Dry the phosphated surface. Powder coat or paint immediately."
- Each step card: large step number (01, 02, 03) in gradient text, icon, title, description
- Connecting line/arrow between steps (CSS border or SVG line)
- AnimateOnScroll with staggered delays

**Step 2: Add to page.tsx**

**Step 3: Commit**

```bash
git add src/components/sections/HowItWorks.tsx src/app/page.tsx
git commit -m "feat: add how-it-works 3-step process section"
```

---

### Task 11: Applications / Industries Section

**Files:**
- Create: `src/components/sections/Applications.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build Applications**

Dark section:
- SectionHeading: label "Industries", title "Built for Real-World Applications"
- Grid of 8 application cards (2x4 on desktop, 2x2 on tablet, 1-col on mobile):
  1. Powder Coating Shops — icon: Factory
  2. Metal Fabricators — icon: Hammer
  3. Automotive Components — icon: Car
  4. Furniture Manufacturing — icon: Armchair
  5. Infrastructure — icon: Building
  6. Storage Tanks & Vessels — icon: Container
  7. Marine & Ship Hulls — icon: Ship
  8. Electrical Panels — icon: Zap
- Each card: PlaceholderImage (16:9), icon overlay, title, short description
- Hover: image zoom, overlay darken, title slide-up

**Step 2: Add to page.tsx**

**Step 3: Commit**

```bash
git add src/components/sections/Applications.tsx src/app/page.tsx
git commit -m "feat: add applications/industries grid section"
```

---

### Task 12: Why InstaPhos (Advantages) Section

**Files:**
- Create: `src/components/sections/Advantages.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build Advantages**

Light section:
- SectionHeading: label "Why Choose Us", title "The InstaPhos Advantage"
- 2x4 grid of feature cards (responsive):
  1. "Zero Effluents" — icon: Leaf — "No hazardous waste. Environmentally safe. No disposal needed."
  2. "Cold Process" — icon: Thermometer — "Works at room temperature. No heating infrastructure."
  3. "No Tanks Required" — icon: PackageX — "Brush it on. No multi-tank line needed."
  4. "High Coverage" — icon: Maximize — "200-250 sq.ft per kg. Cost-effective application."
  5. "IS 101 Compliant" — icon: BadgeCheck — "Passes flexibility, adhesion, and scratch hardness tests."
  6. "Perpetual Solution" — icon: Infinity — "Solution can be reused continuously. Just top up 10%."
  7. "Replaces Sandblasting" — icon: Ban — "Ideal substitute for sandblasting and acid pickling."
  8. "Uniform 3-5μ Coating" — icon: Layers — "Consistent phosphate film without pores."
- Each card: icon in gradient circle, bold title, description text, glass-morphism card style

**Step 2: Add to page.tsx**

**Step 3: Commit**

```bash
git add src/components/sections/Advantages.tsx src/app/page.tsx
git commit -m "feat: add advantages section with 8 feature cards"
```

---

### Task 13: Certifications Section

**Files:**
- Create: `src/components/sections/Certifications.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build Certifications**

Dark section (compact):
- SectionHeading: label "Quality", title "Certified & Trusted"
- Row of 4 certification cards (horizontal, centered):
  1. IS 101 Compliance — shield icon
  2. Patent Pending — scroll icon
  3. Trademark Registered — award icon
  4. Industrial License (IL No. 65490) — building icon
- Each card: large icon, title, brief description, glass card style
- Optional: subtle glow/border animation on hover

**Step 2: Add to page.tsx**

**Step 3: Commit**

```bash
git add src/components/sections/Certifications.tsx src/app/page.tsx
git commit -m "feat: add certifications section"
```

---

### Task 14: Testimonials Section

**Files:**
- Create: `src/components/sections/Testimonials.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build Testimonials**

Light section:
- SectionHeading: label "Testimonials", title "What Our Clients Say"
- Horizontal scrollable carousel (or CSS scroll-snap) of testimonial cards
- Each card: quote icon, testimonial text (italic), avatar placeholder (circle), name (bold), company name, location
- Navigation: left/right arrow buttons + dot indicators
- Use `useState` for active index, Framer Motion `AnimatePresence` for card transitions
- Import data from `src/data/testimonials.ts`

**Step 2: Add to page.tsx**

**Step 3: Commit**

```bash
git add src/components/sections/Testimonials.tsx src/app/page.tsx
git commit -m "feat: add testimonials carousel section"
```

---

### Task 15: Clients Section

**Files:**
- Create: `src/components/sections/Clients.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build Clients**

Dark section (compact):
- Headline: "Trusted by 500+ Businesses Across India"
- Logo grid: 4x3 grid (responsive) of placeholder client logos
- Each logo: gray/muted placeholder rectangle with company initial, hover: brighten to white
- Optional: infinite horizontal scroll marquee animation for the logos
- Import data from `src/data/clients.ts`

**Step 2: Add to page.tsx**

**Step 3: Commit**

```bash
git add src/components/sections/Clients.tsx src/app/page.tsx
git commit -m "feat: add clients logo grid section"
```

---

### Task 16: About Us Section

**Files:**
- Create: `src/components/sections/About.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build About**

Light section:
- SectionHeading: label "About Us", title "Pioneering Metal Pretreatment from Kerala"
- Two-column layout:
  - Left: PlaceholderImage (factory/team photo, aspect 4:3)
  - Right: Company story text — MHRV Enterprises founding, Kannur-based manufacturing, innovation in phosphating chemistry, commitment to eco-friendly solutions, vision for making phosphating accessible to every powder coater in India
- Key stats below: Founded year, Products manufactured, States served
- "Learn More" link to `/about`

**Step 2: Add to page.tsx**

**Step 3: Commit**

```bash
git add src/components/sections/About.tsx src/app/page.tsx
git commit -m "feat: add about us section with company story"
```

---

### Task 17: Map & Contact Section

**Files:**
- Create: `src/components/sections/Contact.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build Contact**

Dark section:
- SectionHeading: label "Get In Touch", title "Ready to Transform Your Coating Process?"
- Two-column layout:
  - Left: Contact info cards — Address (with map pin icon), Phone (clickable tel: link), Mobile/WhatsApp (clickable wa.me link), Email (clickable mailto: link). Each in a glass card.
  - Right: Embedded Google Maps iframe centered on coordinates 11.7480, 75.4890 (Kannur, Kerala). Rounded corners, border.
- Below map: Simple contact form (Name, Phone, Message, Submit button). Form uses `mailto:` action or a simple Formspree/Netlify Forms integration placeholder. For v1, the submit button can open a pre-filled WhatsApp message.

**Step 2: Add to page.tsx**

**Step 3: Commit**

```bash
git add src/components/sections/Contact.tsx src/app/page.tsx
git commit -m "feat: add contact section with map, info cards, and enquiry form"
```

---

### Task 18: Blog Preview Section

**Files:**
- Create: `src/components/sections/BlogPreview.tsx`
- Create: `src/components/BlogCard.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Build BlogCard**

Card for a blog article preview. Props: title, excerpt, slug, date, readingTime, coverImage (placeholder). Renders: PlaceholderImage (16:9), date + reading time row, title (bold), excerpt (truncated 2 lines), "Read More →" link.

**Step 2: Build BlogPreview section**

Light section:
- SectionHeading: label "Knowledge Base", title "Learn About Phosphating"
- Grid of 3 BlogCards (latest articles)
- "View All Articles →" button linking to `/blog`
- Articles are imported from a utility that reads MDX frontmatter (we'll build this in Phase 4)
- For now, hardcode 3 placeholder blog entries

**Step 3: Add to page.tsx as the last section before Footer**

**Step 4: Commit**

```bash
git add src/components/sections/BlogPreview.tsx src/components/BlogCard.tsx src/app/page.tsx
git commit -m "feat: add blog preview section with article cards"
```

---

## Phase 4: Blog System

### Task 19: Set Up MDX Blog Infrastructure

**Files:**
- Create: `src/lib/blog.ts`
- Create: `content/blog/what-is-phosphating.mdx`
- Create: `content/blog/3-in-1-vs-7-tank.mdx`
- Create: `content/blog/how-to-phosphate-by-brushing.mdx`
- Create: `content/blog/cold-vs-hot-phosphating.mdx`
- Create: `content/blog/why-phosphating-matters.mdx`
- Create: `content/blog/phosphating-tmt-bars.mdx`

**Step 1: Create blog utility**

`src/lib/blog.ts`:
- `getAllPosts()`: reads all `.mdx` files from `content/blog/`, parses frontmatter with `gray-matter`, calculates reading time with `reading-time`, returns array sorted by date desc
- `getPostBySlug(slug)`: returns single post with parsed frontmatter + raw MDX content
- `getLatestPosts(count)`: returns N most recent posts
- Each post frontmatter: `title`, `date`, `excerpt`, `coverImage`, `author`

**Step 2: Create 6 MDX blog articles**

Write real, useful content for each article (500-800 words each) based on the domain research. Use technical accuracy from the InstaPhos product profile. Include frontmatter.

Each article should be genuinely helpful for powder coating shop owners — this is content marketing that demonstrates expertise.

**Step 3: Commit**

```bash
git add src/lib/blog.ts content/blog/
git commit -m "feat: add MDX blog system with 6 phosphating articles"
```

---

### Task 20: Blog Listing Page

**Files:**
- Create: `src/app/blog/page.tsx`

**Step 1: Build blog listing page**

- Page title: "Knowledge Base — InstaPhos"
- SectionHeading: "Phosphating Guides & Insights"
- Grid of BlogCards (2 cols desktop, 1 col mobile) for all posts
- Use `getAllPosts()` from `src/lib/blog.ts`
- Static generation with no dynamic params needed

**Step 2: Verify**

Navigate to `/blog` — should show all 6 articles in a grid.

**Step 3: Commit**

```bash
git add src/app/blog/page.tsx
git commit -m "feat: add blog listing page"
```

---

### Task 21: Individual Blog Post Page

**Files:**
- Create: `src/app/blog/[slug]/page.tsx`
- Create: `src/components/MdxContent.tsx`

**Step 1: Build MDX renderer component**

`src/components/MdxContent.tsx`: Uses `next-mdx-remote` to render MDX content with styled components. Apply prose typography styles (Tailwind `@tailwindcss/typography` plugin — install if needed). Dark theme prose styles.

**Step 2: Build blog post page**

`src/app/blog/[slug]/page.tsx`:
- `generateStaticParams()` returns all slugs from `getAllPosts()`
- Page renders: back link to /blog, title, author, date, reading time, cover placeholder image, MDX content, related articles at bottom
- Generate metadata for SEO (title, description from excerpt, Open Graph)

**Step 3: Install typography plugin if needed**

```bash
npm install @tailwindcss/typography
```

Add to Tailwind config plugins.

**Step 4: Verify**

Navigate to `/blog/what-is-phosphating` — should render full article with proper typography.

**Step 5: Commit**

```bash
git add src/app/blog/[slug]/ src/components/MdxContent.tsx tailwind.config.ts package.json package-lock.json
git commit -m "feat: add individual blog post pages with MDX rendering"
```

---

## Phase 5: Product & Static Pages

### Task 22: Product Detail Pages

**Files:**
- Create: `src/app/products/page.tsx`
- Create: `src/app/products/[slug]/page.tsx`

**Step 1: Build product listing page**

`/products` — Grid of all products with ProductCard components. Grouped by category: "3-in-1 Solutions" (hero), "Eco Range", "Specialty Products".

**Step 2: Build product detail page**

`/products/[slug]`:
- `generateStaticParams()` returns all product slugs
- Layout: Large product placeholder image (left), product info (right)
- Info: name, tagline, full description, method badges, metal badges, mix ratio, treatment schedule (ordered list of steps)
- Below: "How to Use" expandable section with the treatment schedule
- Related products row at bottom
- WhatsApp CTA: "Enquire About This Product" — opens WhatsApp with pre-filled message
- Generate metadata for SEO

**Step 3: Verify**

Navigate to `/products/instaphos-3-in-1-excel` — full product detail page renders.

**Step 4: Commit**

```bash
git add src/app/products/
git commit -m "feat: add product listing and detail pages"
```

---

### Task 23: About Page

**Files:**
- Create: `src/app/about/page.tsx`

**Step 1: Build about page**

Extended version of the About section:
- Hero banner with "About MHRV Enterprises" heading
- Company story section (3-4 paragraphs)
- Mission & Vision cards
- Manufacturing capabilities section with PlaceholderImages
- "Our Commitment" section about eco-friendly, zero-effluent approach
- Team/founder placeholder section
- CTA: "Get in Touch" linking to contact

**Step 2: Commit**

```bash
git add src/app/about/page.tsx
git commit -m "feat: add about page"
```

---

### Task 24: Contact Page

**Files:**
- Create: `src/app/contact/page.tsx`

**Step 1: Build contact page**

Dedicated contact page:
- Hero: "Let's Talk" heading
- Two-column: contact form (left) + contact info & map (right)
- Form: Name, Email, Phone, Company Name, Message, Submit
- Submit opens WhatsApp with formatted message (for v1)
- Full address, phone links, email link, business hours (if available)
- Google Maps embed (larger than homepage version)

**Step 2: Commit**

```bash
git add src/app/contact/page.tsx
git commit -m "feat: add contact page"
```

---

## Phase 6: Polish & SEO

### Task 25: SEO & Metadata

**Files:**
- Modify: `src/app/layout.tsx`
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`
- Create: `public/manifest.json`

**Step 1: Enhance root metadata**

In `layout.tsx`, add comprehensive metadata:
- Title template: `%s | InstaPhos`
- Description, keywords, Open Graph with placeholder image
- JSON-LD structured data for `LocalBusiness` schema (company name, address, phone, coordinates)

**Step 2: Create sitemap.ts**

Dynamic sitemap generation including all product pages, blog posts, and static pages.

**Step 3: Create robots.ts**

Standard robots allowing all crawlers.

**Step 4: Create manifest.json**

Basic PWA manifest with InstaPhos branding.

**Step 5: Commit**

```bash
git add src/app/layout.tsx src/app/sitemap.ts src/app/robots.ts public/manifest.json
git commit -m "feat: add SEO metadata, sitemap, robots.txt, and web manifest"
```

---

### Task 26: Responsive Polish & Final Review

**Files:**
- Various component files for responsive tweaks

**Step 1: Test all breakpoints**

Test on mobile (375px), tablet (768px), desktop (1280px), large desktop (1536px). Fix any layout issues.

**Step 2: Verify all links and navigation**

- All navbar links scroll to correct sections on homepage
- All navbar links navigate correctly from sub-pages
- Product cards link to correct detail pages
- Blog cards link to correct articles
- WhatsApp links open correctly
- Phone/email links work

**Step 3: Build test**

```bash
npm run build
```

Expected: Build succeeds with no errors. Static pages are generated for all routes.

**Step 4: Commit any fixes**

```bash
git add -A
git commit -m "fix: responsive polish and link verification"
```

---

### Task 27: Performance & Accessibility Check

**Step 1: Run build and check output**

```bash
npm run build
npm run start
```

Verify all pages load correctly in production mode.

**Step 2: Check accessibility basics**

- All images have alt text (placeholder descriptions)
- Color contrast meets WCAG AA on both dark and light sections
- Focus states visible on interactive elements
- Semantic HTML (nav, main, section, article, footer)
- Skip-to-content link

**Step 3: Final commit**

```bash
git add -A
git commit -m "fix: accessibility and performance improvements"
```

---

## Summary

| Phase | Tasks | Description |
|-------|-------|-------------|
| 1 | 1-3 | Project scaffold, theme, data files |
| 2 | 4-6 | Navbar, footer, reusable UI components |
| 3 | 7-18 | All 12 homepage sections |
| 4 | 19-21 | MDX blog system with 6 articles |
| 5 | 22-24 | Product detail, about, contact pages |
| 6 | 25-27 | SEO, responsive polish, accessibility |

**Total: 27 tasks across 6 phases.**

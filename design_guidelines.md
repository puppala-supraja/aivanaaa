# Design Guidelines: Software Solutions Company Website

## Design Approach
**Reference-Based**: Inspired by modern tech companies like Stripe, Vercel, and Linear—clean, professional, minimal but impactful with strategic use of photography and subtle motion.

## Typography
- **Primary Font**: Inter (Google Fonts) - clean, professional, excellent readability
- **Hierarchy**:
  - Hero Headlines: 4xl to 6xl (font-bold)
  - Section Headers: 3xl to 4xl (font-semibold)
  - Subsections: xl to 2xl (font-medium)
  - Body Text: base to lg (font-normal)
  - Captions: sm (font-normal)

## Layout System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-8 to gap-12
- Container max-width: max-w-7xl with px-6 to px-8

## Page Structure (6 Key Sections)

### 1. Hero Section (80vh)
- Large hero image: Modern office workspace with software development team collaborating, high-quality professional photography
- Overlay: Subtle gradient (dark to transparent) for text legibility
- Centered content with bold headline, supporting subtext, dual CTAs (primary + secondary)
- Buttons with blurred backgrounds when over images

### 2. Services Grid (Multi-Column)
- 3-column layout (desktop), 2-column (tablet), 1-column (mobile)
- Each service card includes:
  - Icon from Heroicons (code, device-mobile, chat-bubble, etc.)
  - Service title
  - Brief description (2-3 lines)
  - "Learn More" link
- Featured images: Screenshots of actual app interfaces, web designs, AI chatbot demos

### 3. Solutions Showcase
- Alternating 2-column layout (image-text, text-image pattern)
- High-quality photos: Development teams, modern tech offices, code on screens, client meetings
- Each solution block includes title, detailed description, key benefits list, CTA

### 4. Process/Technology Section
- Single column with max-w-4xl for readability
- Timeline or step-by-step visual (horizontal on desktop, vertical on mobile)
- Supporting images: Technology stack visuals, workflow diagrams (clean, minimal)

### 5. Social Proof
- 2-3 column testimonial cards
- Client logos section (5-6 recognizable brands in grayscale)
- Optional: Case study highlights with before/after metrics

### 6. Contact/CTA Section
- 2-column split: Contact form (left) + Company info/office photo (right)
- Include: Office hours, response time expectation, alternative contact methods
- Background: Office interior photo with overlay or plain with accent element

## Component Library

**Navigation**
- Sticky header with logo, main nav links, CTA button
- Transparent initially, solid background on scroll (scroll-triggered transition)

**Buttons**
- Primary: Solid with subtle shadow
- Secondary: Outlined
- Blurred backgrounds when overlaying images

**Cards**
- Minimal shadow (shadow-sm to shadow-md)
- Rounded corners (rounded-lg to rounded-xl)
- Hover: Subtle lift effect (translate-y-1)

**Forms**
- Clean input fields with focus states (ring-2)
- Labels above inputs
- Clear error states

## Scrolling Effects (Minimal, Strategic)
- Parallax on hero image (subtle depth)
- Fade-in animations for section content as they enter viewport
- Smooth scroll behavior for anchor links
- Avoid excessive animations—maintain professional feel

## Images Reference

**Required Images**:
1. **Hero**: Large panoramic office space (1920x1080) - modern, bright, collaborative
2. **App Development**: Mobile device mockups showing custom apps
3. **Web Design**: Desktop/laptop displaying modern web interface
4. **AI Chatbot**: Chat interface screenshot or conversational UI
5. **Office Environment**: Team working together (2-3 photos)
6. **Technology**: Code editor, server racks, or abstract tech visuals

**Image Treatment**: Professional photography, natural lighting, authentic (not overly staged). Use subtle overlays on hero/background images for text contrast.

## Accessibility
- Minimum contrast ratio 4.5:1 for all text
- Focus indicators on all interactive elements
- Semantic HTML structure
- Alt text for all images

## Hosting Note
While design guidelines don't cover implementation, ensure images are optimized (WebP format, responsive sizes) for serverless performance and fast loading.
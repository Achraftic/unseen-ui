# Standalone Components for `resume_builder_monorepo`

This directory contains standalone, self-contained components extracted from **ShadowUI**.

All components in this directory use **hardcoded Tailwind CSS colors** (slate/zinc neutrals and vibrant blue accents) instead of theme CSS variables (`--primary`, `--background`, `--card`, etc.). This guarantees they look identical and never clash or break, regardless of what color scheme or global variables exist in your monorepo.

---

## 📁 Directory Structure

```
extracted-components/
├── ui/
│   ├── button.tsx           # Standalone Button primitive (blue default, secondary, outline, ghost)
│   ├── primary-btn.tsx      # Tactile Blue Button (inset shadow, hairline ring, elevated shadow)
│   ├── secondary-btn.tsx    # Tactile Secondary Button (inset shadow, hairline ring)
│   ├── input.tsx            # Clean Input with blue focus ring
│   ├── label.tsx            # Accessible Label primitive
│   └── card.tsx             # Card, CardHeader, CardTitle, CardContent, CardFooter
├── buttons/
│   ├── button-collection.tsx# 9 distinct button styles (Fancy Inset, Glass Tech, Glow, Pills, etc.)
│   └── rainbow-button.tsx   # Dual rainbow glow CTA buttons
├── cards/
│   ├── card-master.tsx      # MasterCard limit card with embossed inset shadows and balance toggle
│   ├── card-inverted.tsx    # Inverted radius card with blue ambient glow lighting
│   ├── card-order-receipt.tsx# Receipt breakdown card with emerald status badge
│   └── card-with-hover.tsx  # Interactive product card with gradient overlay
├── login/
│   ├── login-01.tsx         # Clean minimal authentication card
│   ├── login-gradient.tsx   # Dual ambient blue glow lighting login form
│   └── login-with-email.tsx # Split view social OAuth + magic link login
├── header/
│   ├── header-01.tsx        # Floating dual-pill header with responsive mobile collapse & theme toggle
│   └── header-02.tsx        # Full-width navbar with search bar and CTA buttons
└── footer/
    └── footer-01.tsx        # Clean responsive site footer
```

---

## 🚀 How to Copy into `D:\resume_builder_monorepo`

### Step 1: Copy Files
Copy the entire `extracted-components` folder (or individual subfolders) into your project:

```powershell
# Copy to your monorepo apps or packages:
Copy-Item -Path "c:\Users\hp\Desktop\projet\ShadowUI\extracted-components" -Destination "D:\resume_builder_monorepo\src\components\shadow-ui" -Recurse
```

### Step 2: Ensure Required Dependencies
The components rely on standard React / Tailwind packages:
```bash
npm install lucide-react class-variance-authority clsx tailwind-merge radix-ui
```

### Step 3: Utility Function (`cn`)
Ensure your monorepo has the standard `cn` helper (e.g. in `@/lib/utils` or `src/lib/utils`):
```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## 🎨 Color Palette Reference (Self-Contained)

| Element | Light Mode | Dark Mode |
|---|---|---|
| **Primary Action** | `bg-blue-600 hover:bg-blue-700 text-white` | `bg-blue-600 hover:bg-blue-700 text-white` |
| **Primary Inset Shadow** | `inset-shadow-sm inset-shadow-white/35` | `inset-shadow-sm inset-shadow-white/35` |
| **Primary Ring** | `ring-1 ring-blue-500/80` | `ring-1 ring-blue-500/80` |
| **Secondary Button** | `bg-zinc-100 hover:bg-zinc-200 text-zinc-900` | `bg-zinc-800 hover:bg-zinc-700 text-zinc-100` |
| **Card / Container** | `bg-white border-zinc-200 text-zinc-900` | `bg-zinc-900 border-zinc-800 text-zinc-100` |
| **Muted Text** | `text-zinc-500` | `text-zinc-400` |

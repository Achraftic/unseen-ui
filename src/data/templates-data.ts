export interface TemplateProject {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  githubUrl: string;
  previewUrl?: string;
}

export const templatesData: TemplateProject[] = [
  {
    id: "startup-landing",
    title: "Startup Landing Page",
    description:
      "A modern, high-converting landing page with hero section, features grid, testimonials, and call-to-action buttons. Perfect for SaaS products, startups, and digital agencies.",
    techStack: ["nextjs", "tailwindcss", "framer-motion", "shadcn-ui"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    githubUrl: "https://github.com/example/startup-landing",
    previewUrl: "https://startup-landing-demo.vercel.app",
  },
  {
    id: "admin-dashboard",
    title: "Admin Dashboard",
    description:
      "Interactive admin dashboard with real-time charts, data tables, analytics widgets, and user management. Built for monitoring and managing your applications.",
    techStack: ["nextjs", "tailwindcss", "framer-motion", "shadcn-ui"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    githubUrl: "https://github.com/example/admin-dashboard",
    previewUrl: "https://admin-dashboard-demo.vercel.app",
  },
  {
    id: "auth-pages",
    title: "Authentication Pages",
    description:
      "Complete authentication flow with login, register, password reset, and email verification pages. Includes social login buttons and form validation.",
    techStack: ["nextjs", "tailwindcss", "shadcn-ui", "supabase"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop",
    githubUrl: "https://github.com/example/auth-pages",
    previewUrl: "https://auth-pages-demo.vercel.app",
  },
];

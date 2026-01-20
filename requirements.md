## Packages
framer-motion | Complex animations for page transitions and scroll reveals
react-icons | Social icons (FaGithub, FaLinkedin, etc.) if Lucide doesn't cover specific brand icons
clsx | Utility for constructing className strings conditionally
tailwind-merge | Utility for merging Tailwind classes efficiently

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  display: ["var(--font-display)"],
  body: ["var(--font-body)"],
  mono: ["var(--font-mono)"],
}

Dynamic images are located at /images/
Static assets should be imported or referenced from public folder

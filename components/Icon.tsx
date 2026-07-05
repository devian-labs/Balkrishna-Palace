import { icons, type LucideProps } from "lucide-react";

function toPascal(name: string): string {
  return name
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

/** Renders a Lucide icon by its kebab-case name (matches data files). */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[toPascal(name) as keyof typeof icons];
  if (!Cmp) return null;
  return <Cmp {...props} />;
}

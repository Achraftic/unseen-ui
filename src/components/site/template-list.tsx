import { TemplateCard } from "./template-card";
import { templatesData, type TemplateProject } from "@/data/templates-data";
import { cn } from "@/lib/utils";

export interface TemplateListProps {
  readonly templates?: readonly TemplateProject[];
  readonly className?: string;
}

export function TemplateList({ templates = templatesData, className }: TemplateListProps) {
  return (
    <div className={cn("mx-auto max-w-7xl space-y-8", className)}>
      {templates.map((template, index) => (
        <TemplateCard key={template.id || index} template={template} />
      ))}
    </div>
  );
}

export default TemplateList;


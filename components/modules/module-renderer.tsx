import type { ModuleConfig, ListModuleData, TableModuleData } from "@/config/modules";
import { ListModule } from "@/components/modules/list-module";
import { Section } from "@/components/modules/section";
import { TableModule } from "@/components/modules/table-module";

type ModuleRendererProps = {
  module: ModuleConfig;
};

export function ModuleRenderer({ module }: ModuleRendererProps) {
  let content: React.ReactNode;

  switch (module.type) {
    case "table":
      content = <TableModule data={module.data as TableModuleData} />;
      break;
    case "list":
      content = <ListModule data={module.data as ListModuleData} />;
      break;
    default:
      return null;
  }

  return (
    <Section title={module.title} sourceNote={module.sourceNote}>
      {content}
    </Section>
  );
}

import type { ListModuleData } from "@/config/modules";

type ListModuleProps = {
  data: ListModuleData;
};

export function ListModule({ data }: ListModuleProps) {
  if (data.groups?.length) {
    return (
      <div className="space-y-4">
        {data.groups.map((group) => (
          <div key={group.title} className="space-y-2">
            <h3 className="text-sm font-semibold text-zinc-800">{group.title}</h3>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-xl bg-zinc-50 px-3 py-2 text-sm text-zinc-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {data.items?.map((item) => (
        <li
          key={item}
          className="rounded-xl bg-zinc-50 px-3 py-2 text-sm text-zinc-700"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

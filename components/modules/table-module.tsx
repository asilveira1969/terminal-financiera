import type { TableModuleData } from "@/config/modules";

type TableModuleProps = {
  data: TableModuleData;
};

export function TableModule({ data }: TableModuleProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-200 text-xs uppercase tracking-[0.18em] text-zinc-500">
            {data.columns.map((column) => (
              <th key={column} className="px-0 py-3 font-medium first:pr-4">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, index) => (
            <tr key={`${row[data.columns[0]]}-${index}`} className="border-b border-zinc-100 last:border-b-0">
              {data.columns.map((column) => (
                <td
                  key={column}
                  className="px-0 py-3 pr-4 text-sm text-zinc-700"
                >
                  {row[column]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

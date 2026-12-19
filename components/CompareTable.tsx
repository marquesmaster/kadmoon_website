import { t } from '@/lib/i18n/server';
/** A comparison table in the site style. The first column holds row labels. */
export function CompareTable({
  columns,
  rows,
  highlightLast = false,
  testId,
}: {
  columns: string[];
  rows: string[][];
  highlightLast?: boolean;
  testId?: string;
}) {
  const last = columns.length - 1;
  return (
    <div className="overflow-x-auto rounded-3xl border border-line" data-testid={testId}>
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line bg-raised">
            {columns.map((c, i) => (
              <th
                key={`${c}-${i}`}
                scope="col"
                className={`px-5 py-4 text-[13px] font-medium uppercase tracking-[0.12em] ${
                  highlightLast && i === last ? 'text-accent-soft' : 'text-dim'
                }`}
              >
                {t(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-line last:border-b-0">
              {r.map((cell, i) => (
                <td
                  key={i}
                  className={`px-5 py-4 align-top text-[15px] leading-snug ${
                    i === 0
                      ? 'font-normal text-white'
                      : highlightLast && i === last
                        ? 'bg-accent/[0.06] font-light text-white'
                        : 'font-light text-muted'
                  }`}
                >
                  {t(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

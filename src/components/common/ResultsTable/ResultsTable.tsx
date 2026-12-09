import styles from './ResultsTable.module.css';

export interface TableColumn {
  label: string;
  numeric?: boolean;
  /** Kolom jumlah lulus diberi warna status Passed. */
  pass?: boolean;
  mono?: boolean;
}

type Cell = string | number;

interface ResultsTableProps {
  /** Nama tabel untuk pembaca layar dan wadah scroll. */
  caption: string;
  columns: TableColumn[];
  /** Sel pertama setiap baris menjadi judul baris. */
  rows: Cell[][];
  totals?: Cell[];
  testId?: string;
}

function cellClass(column: TableColumn | undefined): string | undefined {
  if (!column) return undefined;
  return (
    [column.numeric ? styles.numeric : '', column.pass ? styles.pass : '']
      .filter(Boolean)
      .join(' ') || undefined
  );
}

/** Tabel hasil uji; di layar sempit di-scroll di dalam wadahnya, bukan menggeser halaman (AC-20). */
export function ResultsTable({ caption, columns, rows, totals, testId }: ResultsTableProps) {
  const first = columns[0];
  return (
    // Wadah scroll harus bisa difokus agar bisa di-scroll dengan keyboard.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className={styles.wrap} role="region" aria-label={caption} tabIndex={0}>
      <table className={styles.table} data-testid={testId}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label} scope="col" className={cellClass(column)}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={String(row[0])}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className={first?.mono ? styles.mono : undefined}>
                    {cell}
                  </th>
                ) : (
                  <td key={index} className={cellClass(columns[index])}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
        {totals ? (
          <tfoot>
            <tr>
              {totals.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={index} className={cellClass(columns[index])}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          </tfoot>
        ) : null}
      </table>
    </div>
  );
}

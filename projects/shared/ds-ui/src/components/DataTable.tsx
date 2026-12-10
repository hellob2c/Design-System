import React from 'react';

export interface ColumnDef<T> { key: keyof T; header: string; }
export interface DataTableProps<T extends { id: string }> { columns: ColumnDef<T>[]; rows: T[]; }

export function DataTable<T extends { id: string }>({ columns, rows }: DataTableProps<T>) {
  return (
    <div
      className="overflow-x-auto border"
      style={{
        backgroundColor: 'var(--ds-bg-surface, #ffffff)',
        borderColor: 'var(--ds-border-default, #e2e8f0)',
        borderRadius: 'var(--ds-radius-lg, 12px)'
      }}
    >
      <table className="w-full border-collapse text-left">
        <thead>
          <tr
            className="border-b"
            style={{
              backgroundColor: 'var(--ds-brand-navy-subtle, #eaf0f6)',
              color: 'var(--ds-brand-navy, #0d2847)',
              borderColor: 'var(--ds-border-default, #e2e8f0)'
            }}
          >
            {columns.map((c) => (
              <th key={String(c.key)} className="text-xs font-bold uppercase tracking-wider" style={{ padding: 'var(--ds-cell-pad, 11px 16px)' }}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b hover:bg-[var(--ds-bg-subtle,#f8fafc)]" style={{ borderColor: 'var(--ds-border-default, #f1f5f9)' }}>
              {columns.map((c) => (
                <td key={String(c.key)} style={{ padding: 'var(--ds-cell-pad, 11px 16px)', fontSize: 'var(--ds-font-size-base, 14px)', color: 'var(--ds-text-main, #334155)' }}>{String(row[c.key] ?? '')}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

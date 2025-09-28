import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { DataTableProps, Column } from './types';
import { cn } from '@/lib/utils';

interface DataTableState {
  sortKey: string | null;
  sortDirection: 'asc' | 'desc';
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  onRowClick,
  className,
  emptyMessage = 'No hay datos disponibles'
}: DataTableProps<T>) {
  const [sortState, setSortState] = React.useState<DataTableState>({
    sortKey: null,
    sortDirection: 'asc'
  });

  const handleSort = (column: Column<T>) => {
    if (!column.sortable) return;

    const key = column.key as string;
    
    if (sortState.sortKey === key) {
      setSortState({
        sortKey: key,
        sortDirection: sortState.sortDirection === 'asc' ? 'desc' : 'asc'
      });
    } else {
      setSortState({
        sortKey: key,
        sortDirection: 'asc'
      });
    }
  };

  const getSortedData = React.useMemo(() => {
    if (!sortState.sortKey) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortState.sortKey!];
      const bValue = b[sortState.sortKey!];

      if (aValue === bValue) return 0;

      let result = 0;
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        result = aValue.localeCompare(bValue);
      } else {
        result = aValue < bValue ? -1 : 1;
      }

      return sortState.sortDirection === 'desc' ? -result : result;
    });
  }, [data, sortState]);

  const getCellValue = (row: T, column: Column<T>) => {
    const value = row[column.key as keyof T];
    
    if (column.render) {
      return column.render(value, row);
    }
    
    return value;
  };

  if (loading) {
    return (
      <div className={cn("rounded-md border", className)}>
        <div className="p-4">
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("rounded-md border", className)}>
      <div className="relative w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
              {columns.map((column, index) => (
                <th 
                  key={index}
                  className={cn(
                    "h-12 px-4 text-left align-middle font-medium text-muted-foreground",
                    column.className,
                    column.sortable && "cursor-pointer select-none hover:bg-accent hover:text-accent-foreground"
                  )}
                  style={column.width ? { width: column.width } : undefined}
                  onClick={() => handleSort(column)}
                >
                  <div className="flex items-center space-x-2">
                    <span>{column.header}</span>
                    {column.sortable && (
                      <div className="flex flex-col">
                        {sortState.sortKey === column.key ? (
                          sortState.sortDirection === 'asc' ? (
                            <ChevronUp className="h-3 w-3" />
                          ) : (
                            <ChevronDown className="h-3 w-3" />
                          )
                        ) : (
                          <div className="flex flex-col">
                            <ChevronUp className="h-2 w-2 opacity-50" />
                            <ChevronDown className="h-2 w-2 opacity-50" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {getSortedData.length === 0 ? (
              <tr>
                <td 
                  colSpan={columns.length} 
                  className="h-24 px-4 text-center text-muted-foreground"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              getSortedData.map((row, rowIndex) => (
                <tr 
                  key={rowIndex}
                  className={cn(
                    "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
                    onRowClick && "cursor-pointer"
                  )}
                  onClick={() => onRowClick?.(row)}
                >
                  {columns.map((column, colIndex) => (
                    <td 
                      key={colIndex}
                      className={cn(
                        "p-4 align-middle",
                        column.className
                      )}
                    >
                      {getCellValue(row, column)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
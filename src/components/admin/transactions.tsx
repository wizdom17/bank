"use client";

import React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button"; // Adjust based on your UI lib
import { format } from "date-fns";
import { Trx } from "@/actions/user";
import { useRouter } from "next/navigation";

type Props = {
  data: Trx[];
};

export const TransactionTable: React.FC<Props> = ({ data }) => {
  const columns: ColumnDef<Trx>[] = [
    {
      header: "Transaction ID",
      accessorKey: "id",
      cell: ({ row }) => (
        <span className="text-sm truncate max-w-[140px] inline-block">
          {row.original.id}
        </span>
      ),
    },
    {
      header: "Amount ($)",
      accessorKey: "amount",
      cell: ({ getValue }) => <span>${getValue<number>()}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ getValue }) => {
        const status = getValue<Trx["status"]>();
        const color =
          status === "successfull"
            ? "text-green-600"
            : status === "pending"
              ? "text-yellow-600"
              : status === "processing"
                ? "text-blue-600"
                : "text-red-600";
        return <span className={`${color} capitalize`}>{status}</span>;
      },
    },
    {
      header: "Type",
      accessorKey: "type",
      cell: ({ getValue }) => (
        <span className="capitalize">{getValue<string>()}</span>
      ),
    },
    {
      header: "Created",
      accessorKey: "createdAt",
      cell: ({ getValue }) =>
        format(new Date(getValue<number>()), "dd MMM yyyy, hh:mm a"),
    },
    {
      header: "Actions",
      cell: ({ row }) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            window.location.href = `/admin/dashboard/transactions/${row.original.id}`
          }
        >
          View
        </Button>
      ),
    },
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 8,
      },
    },
  });

  return (
    <div className="overflow-auto rounded-lg border shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-100">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-left font-semibold text-gray-700"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-2 text-gray-700">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t">
        <div className="text-sm text-gray-600">
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

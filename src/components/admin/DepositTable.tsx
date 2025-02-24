"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import moment from "moment";
import { Trx } from "@/actions/admin";
import axios from "axios";
import { toast } from "sonner";

export const columns: ColumnDef<Trx>[] = [
  {
    accessorKey: "id",
    header: "Id",
    cell: ({ row }) => <div className="lowercase">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "userEmail",
    header: "User",
    cell: ({ row }) => (
      <div className="lowercase">{row.getValue("userEmail")}</div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status: string = row.getValue("status");

      // Define background color based on status
      const bgColor =
        status === "success"
          ? "bg-green-500"
          : status === "pending"
          ? "bg-yellow-500"
          : status === "declined"
          ? "bg-red-500"
          : "bg-yellow-600";
      return (
        <div className={`capitalize size-fit p-1 rounded-md ${bgColor}`}>
          {status}
        </div>
      );
    },
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type: string = row.getValue("type");

      // Define background color based on status
      const bgColor =
        type === "withdrawal"
          ? "text-red-500"
          : type === "transfer"
          ? "text-muted-400"
          : "text-green-500";
      return (
        <div className={`capitalize size-fit p-1 rounded-md ${bgColor}`}>
          {type}
        </div>
      );
    },
  },
  {
    accessorKey: "paymentMethod",
    header: "Payment Method",
    cell: ({ row }) => (
      <div className="lowercase">{row.getValue("paymentMethod")}</div>
    ),
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "createdAt",
    header: () => <div className="text-right">Date created</div>,
    cell: ({ row }) => {
      const date = moment(row.getValue("createdAt")).format(
        "MM/DD/YYYY, h:mm a"
      );
      return <div className="text-right font-medium">{date}</div>;
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const payment = row.original;
      const handleAccept = async () => {
        try {
          const promise = axios.post("/api/admin/deposit", {
            id: payment.id,
            user: payment.userId,
            type: "accept",
            amount: payment.amount,
          });
          await promise;
          toast.promise(promise, {
            loading: "Accepting payment...",
            success: "Payment accepted",
            error: "Error accepting payment",
          });
        } catch (error) {
          console.error(error);
          toast.error("Error accepting payment");
        }
      };
      const handleDecline = async () => {
        try {
          const res = await axios.post("/api/admin/deposit", {
            id: payment.id,
            type: "decline",
            user: payment.userId,
            amount: payment.amount
          });
          if (res.status === 200) {
            toast.success("Payment declined");
          }
        } catch (error) {
          console.error(error);
          toast.error("Error declining payment");
        }
      };
      const handleDelete = async () => {
        try {
          const res = await axios.post("/api/admin/deleteTrx", {
            id: payment.id,
          });
          if (res.status === 200) {
            toast.success("Payment deleted");
          }
        } catch (error) {
          console.error(error);
          toast.error("Error deleting payment");
        }
      };
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            {payment.status !== "success" && payment.status !== "declined" && (
              <DropdownMenuItem
                onClick={() => handleAccept()}
                className="cursor-pointer text-light hover:bg-green-500 bg-green-500"
              >
                Accept
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            {payment.status !== "declined" && payment.status !== "success" && (
              <DropdownMenuItem
                onClick={() => handleDecline()}
                className="cursor-pointer text-light hover:bg-red-500 bg-red-500"
              >
                Decline
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleDelete} className="cursor-pointer text-light hover:bg-muted-200 bg-muted-200">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },  },
];

export function DepositTable({ data }: { data: Trx[] }) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    initialState: {
      pagination: {
        pageSize: 6,
      },
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
    },
  });

  return (
    <div className="w-full">
      <div className="flex items-center py-4 px-2">
        <Input
          placeholder="Filter emails..."
          value={
            (table.getColumn("userEmail")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("userEmail")?.setFilterValue(event.target.value)
          }
          className="max-w-sm border-muted-200"
        />
      </div>
      <div className="rounded-md">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4 px-2">
        <div className="flex-1 text-sm text-muted-foreground">
          Showing{" "}
          {table.getState().pagination.pageIndex *
            table.getState().pagination.pageSize +
            1}{" "}
          to{" "}
          {Math.min(
            (table.getState().pagination.pageIndex + 1) *
              table.getState().pagination.pageSize,
            table.getFilteredRowModel().rows.length
          )}{" "}
          of {table.getFilteredRowModel().rows.length} entries
        </div>
        <div className="space-x-2">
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
}

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trx } from "@/actions/user";
import moment from "moment";

const RecentHistory = ({
  transactions,
}: {
  transactions: Trx[] | undefined;
}) => {
  return (
      <Table>
        <TableHeader className="bg-slate-200 rounded-lg">
          <TableRow>
            <TableHead className="min-w-[100px]">Date / Time</TableHead>
            <TableHead className="text-left min-w-[150px]">User</TableHead>
            <TableHead className="min-w-[100px]">Type</TableHead>
            <TableHead className="min-w-[100px]">Status</TableHead>
            <TableHead>Beneficiary</TableHead>
            <TableHead>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions && transactions.length >= 1 ? (
            <>
              {transactions.slice(0, 7).map((trx) => (
                <TableRow key={trx.id}>
                  <TableCell className="font-medium">
                    {moment(trx.createdAt).format("MM/DD/YYYY")}
                  </TableCell>
                  <TableCell>{trx?.userEmail}</TableCell>
                  <TableCell>{trx.type}</TableCell>
                  <TableCell>{trx.status}</TableCell>
                  <TableCell>{trx.beneficiary}</TableCell>
                  <TableCell className="">${trx.amount}</TableCell>
                </TableRow>
              ))}
            </>
          ) : (
            <TableRow>
              <TableCell className="min-w-[200px] text-slate-600">
                NO TRANSACTIONS YET
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
  );
};

export default RecentHistory;

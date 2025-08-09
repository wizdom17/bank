import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trx, User } from "@/actions/user";
import moment from "moment"

const RecentHistory = ({
  transactions,
  user
}: {
  transactions: Trx[] | undefined;
  user:User| undefined
}) => {
  return (
    <div className="p-5 xl:mt-10 mt-20 bg-white shadow-lg shadow-black/10">
      <h1 className="text-lg mb-5 text-[#07a7e3] uppercase font-sans">
        Recent Transaction History
      </h1>
      <Table>
        <TableHeader className="bg-slate-200 rounded-lg">
          <TableRow>
            <TableHead className="w-[100px]">Date / Time</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Beneficiary</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead className="text-right">Amount Balnance</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions && transactions.length >= 1 ? (
            <>
              {transactions.map((trx) => (
                <TableRow key={trx.id}>
                  <TableCell className="font-medium">
                  {moment(trx.createdAt).format('MM/DD/YYYY')}
                  </TableCell>
                  <TableCell>{trx.status}</TableCell>
                  <TableCell>{trx.beneficiary}</TableCell>
                  <TableCell>${trx.amount.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    ${user?.balance.toLocaleString()}
                  </TableCell>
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
    </div>
  );
};

export default RecentHistory;

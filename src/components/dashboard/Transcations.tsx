import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  {
    
  }
];

const TransactionHistory = () => {
  return (
    <div className="p-5 xl:mt-10 mt-20 bg-white shadow-lg shadow-black/10">
      <h1 className="text-lg mb-5 text-[#07a7e3] uppercase font-sans">
        Transaction History
      </h1>
      <Table>
        <TableHeader className="bg-slate-200 rounded-lg">
          <TableRow>
            <TableHead className="w-[100px]">Date / Time</TableHead>
            <TableHead>Credit / Debit</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="text-right">Amount Balnance</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.length < 1 ? (
            <>
              {/* {invoices.map((invoice) => (
                <TableRow key={invoice.invoice}>
                  <TableCell className="font-medium">
                    {invoice.invoice}
                  </TableCell>
                  <TableCell>{invoice.paymentStatus}</TableCell>
                  <TableCell>{invoice.paymentMethod}</TableCell>
                  <TableCell className="text-right">
                    {invoice.totalAmount}
                  </TableCell>
                </TableRow>
              ))} */}
            </>
          ) : (
            <TableRow>
              <TableCell className="min-w-[200px] text-slate-600">NO TRANSACTIONS YET</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default TransactionHistory;

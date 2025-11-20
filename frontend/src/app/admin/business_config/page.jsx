'use client';

import React from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

export default function BUList() {
  const data = [
    { id: 1, bu: "ANC", dc: "ALL NOW COMPLEX" },
    { id: 2, bu: "ANC", dc: "ALL Complex" },
  ];

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this BU?")) {
      console.log("Deleted BU with id:", id);
      // ในจริงจะเรียก API ลบ
    }
  };

  return (
    <div className="bg-[#faf7f2] min-h-screen p-4 sm:p-6 md:p-10 font-[Inter] flex justify-center">
      <div className="w-full max-w-5xl">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-[#3b2f2f]">
          Business Unit Config List
        </h1>

        <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 border border-[#e8e0d4]">
          {/* Search & Create */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
            <input
              type="text"
              placeholder="Search"
              className="border border-[#d8c7b2] rounded-xl px-4 py-2 w-full sm:w-64 focus:ring-2 focus:ring-[#c4a484]"
            />
            <Link
              href="/admin/business_config/create"
              className="bg-[#a67c52] hover:bg-[#936a46] text-white px-4 py-2 rounded-xl transition"
            >
              Create
            </Link>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b text-gray-700 bg-[#f5f1ec]">
                  <th className="py-2 text-center">No</th>
                  <th className="text-center">Business Unit</th>
                  <th className="text-center">DC</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 text-center">{row.id}</td>
                    <td className="text-center">{row.bu}</td>
                    <td className="text-center">{row.dc}</td>
                    <td className="flex justify-center gap-3 py-2">
                      <Link
                        href={`/admin/business-config/edit/${row.id}`}
                        className="p-2 rounded-xl border border-[#d8c7b2] hover:bg-gray-100 transition"
                      >
                        <Pencil size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(row.id)}
                        className="p-2 rounded-xl border border-[#d8c7b2] hover:bg-red-50 transition"
                      >
                        <Trash2 size={18} className="text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-4 text-sm text-gray-600">
            <div className="flex gap-2">
              <button className="px-2 py-1 border rounded-lg hover:bg-gray-100 transition">1</button>
            </div>
            <select className="border rounded-lg px-2 py-1">
              <option>10 / page</option>
              <option>20 / page</option>
              <option>50 / page</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

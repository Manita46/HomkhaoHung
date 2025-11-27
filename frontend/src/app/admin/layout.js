'use client';

import Link from 'next/link';
import { FaTachometerAlt, FaBoxOpen, FaClipboardList, FaCogs } from "react-icons/fa";

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-[#d4a373] text-white p-6 shadow-lg flex flex-col">
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Panel</h2>
        <nav className="flex-1">
          <ul className="space-y-3">

            {/* Dashboard */}
            <li>
              <Link 
                href="/admin/dashboard"
                className="flex items-center py-3 px-4 rounded-lg hover:bg-[#b08968] transition"
              >
                <FaTachometerAlt className="mr-3" /> Dashboard
              </Link>
            </li>

            {/* Products */}
            <li>
              <Link 
                href="/admin/products"
                className="flex items-center py-3 px-4 rounded-lg hover:bg-[#b08968] transition"
              >
                <FaBoxOpen className="mr-3" /> Products
              </Link>
            </li>

            {/* Orders */}
            <li>
              <Link 
                href="/admin/orders"
                className="flex items-center py-3 px-4 rounded-lg hover:bg-[#b08968] transition"
              >
                <FaClipboardList className="mr-3" /> Orders
              </Link>
            </li>

          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-white shadow-md rounded-lg min-h-screen">
        {children}
      </main>
    </div>
  );
}

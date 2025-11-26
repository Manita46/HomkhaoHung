"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function BUForm() {
  const [businessUnit, setBusinessUnit] = useState("");
  const [dc, setDc] = useState("");
  const [sapCode, setSapCode] = useState("");
  const [vehicleGroup, setVehicleGroup] = useState("");
  const [productType, setProductType] = useState("");
  const [remark, setRemark] = useState("");
  const [orderTemplate, setOrderTemplate] = useState("");
  const [defaultIncludeCustomer, setDefaultIncludeCustomer] = useState(false);
  const [defaultIncludeNotes, setDefaultIncludeNotes] = useState(false);
  const [allSubcontractors, setAllSubcontractors] = useState(false);
  const [selectedSubcontractor, setSelectedSubcontractor] = useState("");
  const [newJob, setNewJob] = useState(false);
  const [hubAvailable, setHubAvailable] = useState(false);
  const [firstShipment, setFirstShipment] = useState(false);

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!businessUnit) newErrors.businessUnit = "Please fill in Business Unit Code";
    if (!dc) newErrors.dc = "Please fill in DC";
    if (!sapCode) newErrors.sapCode = "Please fill in Customer SAP Code";
    if (!vehicleGroup) newErrors.vehicleGroup = "Please select Vehicle Group";
    if (!productType) newErrors.productType = "Please select Product Type";
    if (!orderTemplate) newErrors.orderTemplate = "Please select Order Template";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const payload = {
        businessUnit,
        dc,
        sapCode,
        vehicleGroup,
        productType,
        remark,
        orderTemplate,
        defaultIncludeCustomer,
        defaultIncludeNotes,
        allSubcontractors,
        selectedSubcontractor,
        newJob,
        hubAvailable,
        firstShipment,
      };
      console.log("Form Submitted:", payload);
      alert("Form submitted successfully!");
    }
  };

  const inputClass = (field) =>
    `w-full border p-2 rounded-lg focus:ring-2 ${
      errors[field] ? "border-red-500 focus:ring-red-400" : "border-[#d8c7b2] focus:ring-[#c4a484]"
    } bg-[#fdfbf7]`;

  return (
    <div className="p-4 sm:p-6 md:p-10 bg-[#faf7f2] min-h-screen font-[Inter] flex justify-center">
      <div className="w-full max-w-5xl">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-[#3b2f2f]">
          Business Unit Config Form
        </h1>

        <form className="space-y-6 sm:space-y-8" onSubmit={handleSubmit} noValidate>
          {/* ================== BASIC INFO ================== */}
          <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 border border-[#e8e0d4]">
            <div>
              <label className="block mb-1 font-medium text-[#5c4b3c]">
                Business Unit Code <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={businessUnit}
                onChange={(e) => setBusinessUnit(e.target.value)}
                className={inputClass("businessUnit")}
              />
              {errors.businessUnit && <p className="text-red-500 text-sm mt-1">{errors.businessUnit}</p>}
            </div>

            <div>
              <label className="block mb-1 font-medium text-[#5c4b3c]">
                DC <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={dc}
                onChange={(e) => setDc(e.target.value)}
                className={inputClass("dc")}
              />
              {errors.dc && <p className="text-red-500 text-sm mt-1">{errors.dc}</p>}
            </div>

            <div>
              <label className="block mb-1 font-medium text-[#5c4b3c]">
                Customer SAP Code <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={sapCode}
                onChange={(e) => setSapCode(e.target.value)}
                className={inputClass("sapCode")}
              />
              {errors.sapCode && <p className="text-red-500 text-sm mt-1">{errors.sapCode}</p>}
            </div>

            <div>
              <label className="block mb-1 font-medium text-[#5c4b3c]">
                Vehicle Group <span className="text-red-500">*</span>
              </label>
              <select
                value={vehicleGroup}
                onChange={(e) => setVehicleGroup(e.target.value)}
                className={inputClass("vehicleGroup")}
              >
                <option value="">Select</option>
                <option value="Motorbike">Motorbike</option>
                <option value="Bicycle">Bicycle</option>
                <option value="Car">Car</option>
                <option value="Van">Van</option>
              </select>
              {errors.vehicleGroup && <p className="text-red-500 text-sm mt-1">{errors.vehicleGroup}</p>}
            </div>

            <div>
              <label className="block mb-1 font-medium text-[#5c4b3c]">
                Product Type <span className="text-red-500">*</span>
              </label>
              <select
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                className={inputClass("productType")}
              >
                <option value="">Select</option>
                <option value="Coffee">Appetizers</option>
                <option value="Beverage">Main Dishes</option>
                <option value="Bakery">Dessert</option>
                <option value="Dessert">Drinks</option>
              </select>
              {errors.productType && <p className="text-red-500 text-sm mt-1">{errors.productType}</p>}
            </div>

            <div className="md:col-span-2 lg:col-span-3">
              <label className="block mb-1 font-medium text-[#5c4b3c]">Remark</label>
              <input
                type="text"
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                className={inputClass("remark")}
              />
            </div>
          </div>

          {/* ================== ORDER TEMPLATE ================== */}
          <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 border border-[#e8e0d4] grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block mb-1 font-medium text-[#5c4b3c]">
                Order Template <span className="text-red-500">*</span>
              </label>
              <select
                value={orderTemplate}
                onChange={(e) => setOrderTemplate(e.target.value)}
                className={inputClass("orderTemplate")}
              >
                <option value="">Select Template</option>
                <option value="Dine-In">Dine-In</option>
                <option value="Takeaway">Takeaway</option>
                <option value="Delivery">Delivery</option>
              </select>
              {errors.orderTemplate && <p className="text-red-500 text-sm mt-1">{errors.orderTemplate}</p>}
            </div>

            <div className="mt-2 md:mt-0">
              <h3 className="font-semibold text-[#3b2f2f] mb-2">Default Order Info</h3>
              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-2 text-[#4a3b2e]">
                  <input
                    type="checkbox"
                    checked={defaultIncludeCustomer}
                    onChange={(e) => setDefaultIncludeCustomer(e.target.checked)}
                    className="w-5 h-5"
                  />
                  Include Customer Info
                </label>

                <label className="flex items-center gap-2 text-[#4a3b2e]">
                  <input
                    type="checkbox"
                    checked={defaultIncludeNotes}
                    onChange={(e) => setDefaultIncludeNotes(e.target.checked)}
                    className="w-5 h-5"
                  />
                  Include Delivery Notes
                </label>
              </div>
            </div>
          </div>

          {/* ================== SUBCONTRACTOR ================== */}
          <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 border border-[#e8e0d4]">
            <h3 className="font-semibold text-[#3b2f2f] mb-2">Subcontractor</h3>

            <label className="flex items-center gap-2 mb-3 text-[#4a3b2e]">
              <input
                type="checkbox"
                checked={allSubcontractors}
                onChange={(e) => setAllSubcontractors(e.target.checked)}
                className="w-5 h-5"
              />
              All Sub Contractors
            </label>

            <select
              value={selectedSubcontractor}
              onChange={(e) => setSelectedSubcontractor(e.target.value)}
              className="w-full border border-[#d8c7b2] p-2 rounded-lg bg-[#fdfbf7] focus:ring-2 focus:ring-[#c4a484]"
            >
              <option value="">Select Sub Contractor</option>
              <option value="SC1">Local Supplier 1</option>
              <option value="SC2">Local Supplier 2</option>
              <option value="SC3">Local Supplier 3</option>
            </select>
          </div>

          {/* ================== CHECKBOXES ================== */}
          <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 border border-[#e8e0d4] grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex items-center gap-2 text-[#4a3b2e]">
              <input
                type="checkbox"
                checked={newJob}
                onChange={(e) => setNewJob(e.target.checked)}
                className="w-5 h-5"
              />
              New Job
            </label>

            <label className="flex items-center gap-2 text-[#4a3b2e]">
              <input
                type="checkbox"
                checked={hubAvailable}
                onChange={(e) => setHubAvailable(e.target.checked)}
                className="w-5 h-5"
              />
              HUB Available
            </label>

            <label className="flex items-center gap-2 text-[#4a3b2e]">
              <input
                type="checkbox"
                checked={firstShipment}
                onChange={(e) => setFirstShipment(e.target.checked)}
                className="w-5 h-5"
              />
              First Shipment
            </label>
          </div>

          {/* ================== BUTTONS ================== */}
          <div className="flex flex-col sm:flex-row justify-end gap-4 mt-4 sm:mt-6">
            <Link
              href="/admin/business_config"
              className="px-6 py-2 rounded-lg border border-[#c79a8b] text-[#a36a5a] hover:bg-[#f5e8e2] transition text-center"
            >
              Go to List
            </Link>

            <button
              type="button"
              className="px-6 py-2 rounded-lg border border-[#c79a8b] text-[#a36a5a] hover:bg-[#f5e8e2] transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-[#a67c52] text-white hover:bg-[#936a46] transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import { useState } from "react";

function getCurrentDateTime() {
  const now = new Date();
  return now.toLocaleString();
}

export default function Purchaseorder() {
  const navigate = useNavigate();
  const [showform, setShowform] = useState(false);


  return (
    <div className="p-4 flex flex-col min-h-screen">
      {/* Back Button */}
      <button
        className="flex items-center gap-2 px-4 py-2 border rounded-xl bg-white hover:bg-gray-50 text-[15px] font-medium w-fit"
        onClick={() => navigate(-1)}
      > 
        Go Back
      </button>

      {/* Main Container */}
      <div className="flex-grow border border-gray-300 rounded-lg p-6 mt-4 bg-white">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-xl font-semibold">Purchase Order</p>
          <div className="flex gap-2">
            <button className="border px-3 py-1.5 rounded-lg hover:bg-gray-50 font-medium">NEW</button>
            <button className="border px-3 py-1.5 rounded-lg text-gray-400">EDIT</button>
            <button className="border px-3 py-1.5 rounded-lg bg-black text-white">SAVE</button>
            <button className="border px-3 py-1.5 rounded-lg hover:bg-gray-50">DELETE</button>
            <button className="border px-3 py-1.5 rounded-lg hover:bg-gray-50">CLOSE</button>
          </div>
        </div>

        {/* Load PO */}
        <div className="mb-4">
          <p className="text-sm font-medium mb-1">Load Purchase Order</p>
          <select className="w-64 border rounded-lg px-3 py-2 text-sm">
            <option>+ New Order</option>
          </select>
        </div>

        {/* Top Form */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-sm">Supplier Name *</label>
            <select className="w-full border rounded-lg px-3 py-2 mt-1">
              <option>Select supplier</option>
            </select>
          </div>

          <div>
            <label className="text-sm">PO Number</label>
            <input
              type="text"
              value="PO-2026-004"
              disabled
              className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-100"
            />
          </div>

          <div>
            <label className="text-sm">Date</label>
            <input type="date" className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
        </div>

        {/* Order Type */}
        <div className="mb-4">
          <p className="text-sm font-medium mb-2">Order Type</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input type="radio" name="type" defaultChecked /> All Orders
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="type" /> Service
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="type" /> Spare
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="type" /> Purchase Item
            </label>
          </div>
        </div>

        {/* Item Entry Box */}
        <div className="border rounded-lg p-4">
          <div className="grid grid-cols-6 gap-3 mb-3">
            <select className="border rounded-lg px-2 py-2">
              <option>Select item</option>
            </select>

            <input type="number" placeholder="Price" className="border rounded-lg px-2 py-2" />

            <input type="number" placeholder="Quantity" className="border rounded-lg px-2 py-2" />

            <input type="text" placeholder="HSN Code" className="border rounded-lg px-2 py-2" />

            <select className="border rounded-lg px-2 py-2">
              <option>Nos</option>
            </select>

            <div className="flex gap-2">
              <button className="bg-black text-white px-3 rounded-lg">Add</button>
              <button className="border px-3 rounded-lg">Clear</button>
            </div>
          </div>

          {/* Table */}
          <table className="w-full text-sm border-t">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="py-2">S.NO</th>
                <th>ITEM NAME</th>
                <th>PRICE</th>
                <th>QUANTITY</th>
                <th>AMOUNT</th>
                <th>HSN</th>
                <th>UNIT</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-400">
                  No items added yet
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Narration (OUTSIDE item box) */}
        <div className="mt-6">
          <p className="text-sm font-medium mb-2">Narration</p>
          <textarea
            placeholder="Additional notes..."
            className="w-full bg-gray-100 border border-gray-200 rounded-lg px-4 py-3 text-sm"
            rows={2}
          />
        </div>

        {/* Calculation Box (separate like image) */}
        <div className="mt-4 border border-gray-200 rounded-xl bg-gray-50 p-6">
          <div className="flex justify-end">
            <div className="w-full max-w-md text-sm space-y-2">

              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-medium">₹0.00</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">CGST (9%):</span>
                <span className="font-medium">₹0.00</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">SGST (9%):</span>
                <span className="font-medium">₹0.00</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Round Off:</span>
                <span className="font-medium">₹0.00</span>
              </div>

              <div className="border-t pt-3 flex justify-between items-center">
                <span className="font-semibold text-base">Grand Total:</span>
                <span className="font-bold text-blue-600 text-lg">₹0.00</span>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-6 pb-4 border-t border-gray-200 bg-white">
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div>
            <span className="font-medium">Admin User</span>
            <span className="mx-2">|</span>
            <span>{getCurrentDateTime()}</span>
          </div>
          <div>© 2026 PCB Service ERP. Version 1.0.</div>
        </div>
      </div>

      {/* Modal */}
      {showform && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowform(false)}
              className="float-right text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <div>Purchase Report Form</div>
          </div>
        </div>
      )}
    </div>
  );
}

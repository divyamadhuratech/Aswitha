import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialItem = {
  itemName: "",
  qty: "",
  uom: "PCS",
  slno: "",
  remarks: "",
};

export default function SalesDcEntry() {
  const navigate = useNavigate();

  const [inputItem, setInputItem] = useState(initialItem);
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (!inputItem.itemName.trim()) return;
    setItems((prev) => [...prev, inputItem]);
    setInputItem(initialItem);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="bg-white border">

        {/* HEADER */}
        <div className="flex justify-between items-center p-3 border-b">
          <button onClick={() => navigate("/sales")} className="border px-3 py-1">
            ← Back
          </button>

          <div className="flex gap-2">
            {["NEW", "EDIT", "SAVE", "RESET", "DELETE", "PRINT", "CLOSE"].map(
              (btn) => (
                <button key={btn} className="border px-3 py-1 text-sm">
                  {btn}
                </button>
              )
            )}
          </div>
        </div>

        {/* 🔥 ITEM SECTION (LIKE BLUE BOX) */}
        <div className="p-3 border-b">

          {/* INPUT HEADER (acts like table header) */}
          <div className="grid grid-cols-[220px_80px_90px_120px_160px] gap-2 text-xs font-semibold text-gray-600 mb-1">
            <span>ITEM NAME</span>
            <span>QTY</span>
            <span>UOM</span>
            <span>SLNO</span>
            <span>REMARKS</span>
          </div>

          {/* INPUT ROW */}
          <div className="grid grid-cols-[220px_80px_90px_120px_160px_auto] gap-2 items-center">

            <input
              value={inputItem.itemName}
              onChange={(e) =>
                setInputItem({ ...inputItem, itemName: e.target.value })
              }
              className="border px-2 py-1"
            />

            <input
              type="number"
              value={inputItem.qty}
              onChange={(e) =>
                setInputItem({ ...inputItem, qty: e.target.value })
              }
              className="border px-2 py-1"
            />

            <select
              value={inputItem.uom}
              onChange={(e) =>
                setInputItem({ ...inputItem, uom: e.target.value })
              }
              className="border px-2 py-1"
            >
              <option>PCS</option>
              <option>KG</option>
            </select>

            <input
              value={inputItem.slno}
              onChange={(e) =>
                setInputItem({ ...inputItem, slno: e.target.value })
              }
              className="border px-2 py-1"
            />

            <input
              value={inputItem.remarks}
              onChange={(e) =>
                setInputItem({ ...inputItem, remarks: e.target.value })
              }
              className="border px-2 py-1"
            />

            {/* BUTTONS */}
            <div className="flex gap-2">
              <button
                onClick={addItem}
                className="bg-green-500 text-white px-4 py-1"
              >
                Add
              </button>

              <button
                onClick={() => setInputItem(initialItem)}
                className="border px-4 py-1"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* 🔥 ITEMS TABLE */}
        <div className="p-3">

          <div className="text-sm font-semibold mb-1">Items</div>

          <table className="w-full border text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="text-left px-2 py-1">Item Name</th>
                <th className="text-left px-2 py-1">Qty</th>
                <th className="text-left px-2 py-1">UOM</th>
                <th className="text-left px-2 py-1">SLNO</th>
                <th className="text-left px-2 py-1">Remarks</th>
              </tr>
            </thead>

            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4">
                    No items added yet.
                  </td>
                </tr>
              ) : (
                items.map((item, i) => (
                  <tr key={i} className="border-t">
                    <td className="px-2 py-1">{item.itemName}</td>
                    <td className="px-2 py-1">{item.qty}</td>
                    <td className="px-2 py-1">{item.uom}</td>
                    <td className="px-2 py-1">{item.slno}</td>
                    <td className="px-2 py-1">{item.remarks}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

        </div>

      </div>
    </div>
  );
}
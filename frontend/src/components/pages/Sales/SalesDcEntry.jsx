import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const initialItem = {
  itemName: "",
  qty: 0,
  uom: "PCS",
  slno: "",
  remarks: "",
  hsn: "",
};

export default function SalesDcEntry() {
  const dcList = ["DC001", "DC002", "DC003", "DC004"];
  const itemList = ["Item A", "Item B", "Item C", "Item D"];

const [openItemDropdown, setOpenItemDropdown] = useState(false);
const [itemSearch, setItemSearch] = useState("");
const itemRef = useRef(null);

const [openDcDropdown, setOpenDcDropdown] = useState(false);
const [dcSearch, setDcSearch] = useState("");
const dcRef = useRef(null);
useEffect(() => {
  const handleClickOutside = (e) => {
    if (!dcRef.current?.contains(e.target)) {
      setOpenDcDropdown(false);
    }
  };
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);


useEffect(() => {
  const handleClickOutside = (e) => {
    if (!dcRef.current?.contains(e.target)) {
      setOpenDcDropdown(false);
    }
    if (!itemRef.current?.contains(e.target)) {
      setOpenItemDropdown(false);
    }
  };
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);

    const navigate = useNavigate();
  const [customerName, setCustomerName] = useState("");
  const [dcNo, setDcNo] = useState("");
  const [dcDate, setDcDate] = useState("");
  const [orderNo, setOrderNo] = useState("");
  const [status, setStatus] = useState("toBill");
  const [orderDate, setOrderDate] = useState("");
  const [dispatchThrough, setDispatchThrough] = useState("");
  const [invoiceType, setInvoiceType] = useState("service");
  const [stock, setStock] = useState(0);

  const [inputItem, setInputItem] = useState({ ...initialItem });
  const [items, setItems] = useState([]);
  const [selectedDc, setSelectedDc] = useState("");

  const addItem = () => {
    if (!inputItem.itemName.trim()) return;
    setItems((prev) => [...prev, { ...inputItem }]);
    setInputItem({ ...initialItem });
  };

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleReset = () => {
    setCustomerName("");
    setDcNo("");
    setDcDate("");
    setOrderNo("");
    setStatus("toBill");
    setOrderDate("");
    setDispatchThrough("");
    setInvoiceType("service");
    setStock(0);
    setInputItem({ ...initialItem });
    setItems([]);
    setSelectedDc("");
  };

  return (
<div className="min-h-screen w-full bg-slate-50 p-0">
  <div className="w-full min-h-screen rounded-none border border-slate-200 bg-white shadow-none">      
      <div className="p-4">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 p-3 shadow-sm">
           <button

      onClick={() => navigate("/sales")}

      className="px-3 py-1 border rounded-lg"

    >

      ← Back

    </button>
            <div className="flex flex-wrap items-center gap-2">
              {['NEW','EDIT','SAVE','RESET','DELETE','PRINT','CLOSE'].map((label) => (
                <button
                  key={label}
                  className="flex-1 sm:flex-none rounded border border-slate-300 bg-white px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  onClick={label === 'RESET' ? handleReset : undefined}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <h1 className="text-2xl font-semibold">Sales DC Entry</h1>
        </div>

        <section className="grid gap-4 p-4 md:grid-cols-3">
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-slate-500">Customer Name</label>
            <select value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
              <option value="">Select customer</option>
              <option value="customer1">Customer 1</option>
              <option value="customer2">Customer 2</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-slate-500">DC No</label>
            <input value={dcNo} onChange={(e) => setDcNo(e.target.value)} type="text" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-slate-500">DC Date</label>
            <input value={dcDate} onChange={(e) => setDcDate(e.target.value)} type="date" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-slate-500">Order No</label>
            <input value={orderNo} onChange={(e) => setOrderNo(e.target.value)} type="text" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-slate-500">Status</label>
            <div className="flex items-center gap-5 pl-5 p-3">
              <label className="flex items-center gap-2 text-md">
                <input type="radio" name="status" value="toBill" checked={status === 'toBill'} onChange={() => setStatus('toBill')} />
                To Bill
              </label>
              <label className="flex items-center gap-2 text-md">
                <input type="radio" name="status" value="toReserve" checked={status === 'toReserve'} onChange={() => setStatus('toReserve')} />
                To Reserve
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-slate-500">Order Date</label>
            <input value={orderDate} onChange={(e) => setOrderDate(e.target.value)} type="date" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-slate-500">Despatch Through</label>
            <input value={dispatchThrough} onChange={(e) => setDispatchThrough(e.target.value)} type="text" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-slate-500">Types</label>
            <div className="flex items-center gap-5 p-3 pl-5">
              {['Service', 'Spare'].map((type) => (
                <label key={type} className="flex items-center gap-2 text-md">
                  <input type="radio" name="invoiceType" value={type} checked={invoiceType === type} onChange={(e) => setInvoiceType(e.target.value)} />
                  {type}
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2 ">
            <label className="text-xs font-medium uppercase text-slate-500">Stock</label>
            <input value={stock} onChange={(e) => setStock(Number(e.target.value))} type="number" min={0} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
        </section>

        <div className="mt-6 m-4">
            <div className="grid gap-4 md:grid-cols-6">
              <div className="space-y-2">
  <label className="text-xs font-medium uppercase text-slate-500">
    Item Name
  </label>
<div ref={itemRef} className="relative w-full">

    {/* INPUT */}
    <input
      type="text"
      value={itemSearch}
      onChange={(e) => {
        setItemSearch(e.target.value);
        setOpenItemDropdown(true);
        setInputItem((prev) => ({ ...prev, itemName: e.target.value }));
      }}
      onClick={() => setOpenItemDropdown(true)}
      placeholder="Item name"
      className="w-full rounded-lg border border-slate-300 px-3 pr-10 py-2 text-sm outline-none"
    />

    {/* ARROW */}
    <div
      onClick={() => setOpenItemDropdown((prev) => !prev)}
      className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-slate-600"
    >
      ▼
    </div>

    {/* DROPDOWN */}
    {openItemDropdown && (
      <div className="absolute z-10 mt-1 w-full rounded-md border border-slate-300 bg-white shadow-md max-h-40 overflow-y-auto">
        {itemList
          .filter((item) =>
            item.toLowerCase().includes(itemSearch.toLowerCase())
          )
          .map((item) => (
            <div
              key={item}
              onClick={() => {
                setInputItem((prev) => ({ ...prev, itemName: item }));
                setItemSearch(item);
                setOpenItemDropdown(false);
              }}
              className="cursor-pointer px-3 py-2 text-sm hover:bg-slate-100"
            >
              {item}
            </div>
          ))}
      </div>
    )}
  </div>
</div>
              <div className="space-y-2 ">
                <label className="text-xs font-medium uppercase text-slate-500">Qty</label>
                <input
                  value={inputItem.qty}
                  onChange={(e) => setInputItem((prev) => ({ ...prev, qty: Number(e.target.value) }))}
                  type="number"
                  min={0}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase text-slate-500">UOM</label>
                <select
                  value={inputItem.uom}
                  onChange={(e) => setInputItem((prev) => ({ ...prev, uom: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option>PCS</option>
                  <option>KG</option>
                  <option>LTR</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase text-slate-500">SLNO</label>
                <input
                  value={inputItem.slno}
                  onChange={(e) => setInputItem((prev) => ({ ...prev, slno: e.target.value }))}
                  type="text"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="SLNO"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase text-slate-500">Remarks</label>
                <input
                  value={inputItem.remarks}
                  onChange={(e) => setInputItem((prev) => ({ ...prev, remarks: e.target.value }))}
                  type="text"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="Remarks"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase text-slate-500">HSN</label>
                <input
                  value={inputItem.hsn}
                  onChange={(e) => setInputItem((prev) => ({ ...prev, hsn: e.target.value }))}
                  type="text"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="HSN"
                />
              </div>
            </div>


        <div className="overflow-x-auto p-4">
          <div className="mt-4">
            <h2 className="text-sm font-semibold">Items</h2>
            <table className="w-full text-left text-sm border border-slate-200">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-2 py-2">Item Name</th>
                  <th className="px-2 py-2">Qty</th>
                  <th className="px-2 py-2">UOM</th>
                  <th className="px-2 py-2">SLNO</th>
                  <th className="px-2 py-2">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-4 text-center text-slate-500">
                      No items added yet.
                    </td>
                  </tr>
                ) : (
                  items.map((item, idx) => (
                    <tr key={idx} className="border-t border-slate-200">
                      <td className="px-2 py-2">{item.itemName}</td>
                      <td className="px-2 py-2">{item.qty}</td>
                      <td className="px-2 py-2">{item.uom}</td>
                      <td className="px-2 py-2">{item.slno}</td>
                      <td className="px-2 py-2">{item.remarks}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs font-semibold uppercase">Operations</span>
              <input
                value={inputItem.itemName}
                onChange={(e) => setInputItem((prev) => ({ ...prev, itemName: e.target.value }))}
                type="text"
                className="w-2/4 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                placeholder="Item name"
              />
              <button
                onClick={addItem}
                className="rounded bg-emerald-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600"
              >
                Add
              </button>
              <button
                onClick={() => setInputItem({ ...initialItem })}
                className="rounded border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
<div className="border-t border-slate-200 p-4">
  <div className="flex items-center gap-4">

    <label className="text-xs font-semibold uppercase tracking-wide text-blue-600 whitespace-nowrap">
      SELECT DC NO TO VIEW / MODIFY DETAILS
    </label>
<div ref={dcRef} className="relative w-[400px]">

  {/* INPUT */}
  <input
    type="text"
    value={dcSearch}
    onChange={(e) => {
      setDcSearch(e.target.value);
      setOpenDcDropdown(true);
    }}
    onClick={() => setOpenDcDropdown(true)}
    placeholder="Enter DC No"
    className="w-full rounded-md border border-blue-400 bg-blue-50 px-3 pr-10 py-2 text-sm text-blue-900 outline-none"
  />

  {/* DROPDOWN ICON */}
  <div
    onClick={() => setOpenDcDropdown((prev) => !prev)}
    className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-blue-700"
  >
    ▼
  </div>

  {/* DROPDOWN */}
  {openDcDropdown && (
    <div className="absolute z-10 mt-1 w-full rounded-md border border-blue-300 bg-white shadow-md max-h-40 overflow-y-auto">
      {dcList
        .filter((dc) =>
          dc.toLowerCase().includes(dcSearch.toLowerCase())
        )
        .map((dc) => (
          <div
            key={dc}
            onClick={() => {
              setSelectedDc(dc);
              setDcSearch(dc);
              setOpenDcDropdown(false);
            }}
            className="cursor-pointer px-3 py-2 text-sm hover:bg-blue-100"
          >
            {dc}
          </div>
        ))}
    </div>
  )}

</div>

  </div>
</div>
      </div>
    </div>
  );
}

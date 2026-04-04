import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const initialItem = {
  itemName: "",
  hsn: "",
  qty: 0,
  price: 0,
  disper: 0,
  disamt: 0,
  uom: "PCS",
  partNo: "",
};

function PerformInvoice() {
  const [billToView, setBillToView] = useState("");
const [openBillDropdown, setOpenBillDropdown] = useState(false);
const billOptions = ["BILL-001", "BILL-002", "BILL-003", "BILL-004", "BILL-005"];
  const [value, setValue] = useState("");
  const [openBill, setOpenBill] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [supplier, setSupplier] = useState("");
  const [billNo, setBillNo] = useState("");
  const [invoiceDate, setInvoiceDate] = useState("");

  const [dcNo, setDcNo] = useState("");
  const [dcDate, setDcDate] = useState("");
  const [orderNo, setOrderNo] = useState("");
  const [orderDate, setOrderDate] = useState("");

  const [paymentTerms, setPaymentTerms] = useState(30);
  const [despatchThrough, setDespatchThrough] = useState("");
  const [invoiceType, setInvoiceType] = useState("service");

  const [inputItem, setInputItem] = useState({ ...initialItem });
  const [items, setItems] = useState([]);

  const [discountSummary, setDiscountSummary] = useState(0);
  const [totalSummary, setTotalSummary] = useState(0);
  const [transport, setTransport] = useState(0);
  const [taxableSummary, setTaxableSummary] = useState(0);
  const [sgst, setSgst] = useState(0);
  const [igst1, setIgst1] = useState(0);
  const [igst2, setIgst2] = useState(0);
  const [roundOff, setRoundOff] = useState(0);
  const [cost, setCost] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [selectedBill, setSelectedBill] = useState("");

  const options = [
    "Supplier 1",
    "Supplier 2",
    "Supplier 3",
    "Supplier 4",
  ];

  const addItem = () => {
    if (!inputItem.itemName.trim()) return;
    setItems((prev) => [...prev, { ...inputItem }]);
    setInputItem({ ...initialItem });
  };

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const clearSummary = () => {
    setDiscountSummary(0);
    setTotalSummary(0);
    setTransport(0);
    setTaxableSummary(0);
    setSgst(0);
    setIgst1(0);
    setIgst2(0);
    setRoundOff(0);
    setCost(0);
    setGrandTotal(0);
  };

  const calculateGrandTotal = () => {
    const computed =
      Number(totalSummary || 0) +
      Number(transport || 0) +
      Number(sgst || 0) +
      Number(igst1 || 0) +
      Number(igst2 || 0) +
      Number(roundOff || 0) -
      Number(discountSummary || 0);
    setGrandTotal(computed);
  };

  const itemsTotal = useMemo(() => {
    const sum = items.reduce((acc, item) => {
      const amount = Number(item.qty || 0) * Number(item.price || 0);
      const net = amount - Number(item.disamt || 0);
      return acc + Math.max(0, net);
    }, 0);
    return sum;
  }, [items]);

  const handleReset = () => {
    setSupplier("");
    setBillNo("");
    setInvoiceDate("");
    setDcNo("");
    setDcDate("");
    setOrderNo("");
    setOrderDate("");
    setPaymentTerms(30);
    setDespatchThrough("");
    setInvoiceType("service");
    setInputItem({ ...initialItem });
    setItems([]);
    clearSummary();
    setCost(0);
    setSelectedBill("");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-2 sm:p-4 lg:p-6">
      <div className="w-full rounded-xl border border-slate-200 bg-white shadow-lg">
        <div className="p-2 sm:p-4 lg:p-6">
          {/* Header Section */}
          <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-lg bg-slate-50 p-2 sm:p-3 shadow-sm">
            <button
              onClick={() => navigate("/sales")}
              className="w-full sm:w-auto px-3 py-2 border rounded-lg text-sm font-semibold hover:bg-slate-100 transition"
            >
              ← Back
            </button>
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {['NEW', 'EDIT', 'SAVE', 'RESET', 'DELETE', 'PRINT'].map((label) => (
                <button
                  key={label}
                  className="flex-1 sm:flex-none rounded border border-slate-300 bg-white px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-800">Performance Invoice</h1>
        </div>

        {/* Form Section */}
        <div className="p-2 sm:p-4 lg:p-6 bg-white border-t border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
            {/* Row 1 */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 w-full sm:w-32">NAME:</label>
              <div className="relative flex-1 w-full">
                <div className="flex">
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="flex-1 rounded-l border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    onClick={() => setOpen(!open)}
                    className="px-2 sm:px-3 border-2 border-l-0 border-gray-400 rounded-r bg-gray-100 text-sm"
                  >
                    ▼
                  </button>
                </div>
                {open && (
                  <div className="absolute top-full left-0 w-full border-2 border-gray-400 bg-white shadow-lg z-10 mt-1">
                    {options.map((item, i) => (
                      <div
                        key={i}
                        onClick={() => {
                          setValue(item);
                          setOpen(false);
                        }}
                        className="px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-gray-100 cursor-pointer text-xs sm:text-sm"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 w-full sm:w-24">BILL NO:</label>
              <input
                value={billNo}
                onChange={(e) => setBillNo(e.target.value)}
                type="text"
                className="flex-1 rounded border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 w-full sm:w-24">DATE:</label>
              <input
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
                type="date"
                className="flex-1 rounded border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            {/* Row 2 */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 w-full sm:w-32">DC NO:</label>
              <input
                value={dcNo}
                onChange={(e) => setDcNo(e.target.value)}
                type="text"
                className="flex-1 rounded border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 w-full sm:w-24">DC DATE:</label>
              <input
                value={dcDate}
                onChange={(e) => setDcDate(e.target.value)}
                type="date"
                className="flex-1 rounded border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs sm:text-sm font-bold text-gray-800 w-full sm:w-24"></label>
            </div>

            {/* Row 3 */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 w-full sm:w-32">ORDER NO:</label>
              <input
                value={orderNo}
                onChange={(e) => setOrderNo(e.target.value)}
                type="text"
                className="flex-1 rounded border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 w-full sm:w-24">ORDER DATE:</label>
              <input
                value={orderDate}
                onChange={(e) => setOrderDate(e.target.value)}
                type="date"
                className="flex-1 rounded border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 lg:col-span-1">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 w-full sm:w-auto">DESPATCH:</label>
              <input
                value={despatchThrough}
                onChange={(e) => setDespatchThrough(e.target.value)}
                type="text"
                className="flex-1 rounded border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            {/* Row 4 */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 w-full sm:w-auto">PAYMENT TERMS:</label>
              <input
                value={paymentTerms}
                onChange={(e) => setPaymentTerms(Number(e.target.value))}
                type="number"
                className="w-full sm:w-20 rounded border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
              />
              <span className="text-xs sm:text-sm text-slate-600">30-Apr-26</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 sm:col-span-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="invoiceType"
                  value="service"
                  checked={invoiceType === "service"}
                  onChange={(e) => setInvoiceType(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-xs sm:text-sm font-semibold">SERVICE</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="invoiceType"
                  value="spare"
                  checked={invoiceType === "spare"}
                  onChange={(e) => setInvoiceType(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-xs sm:text-sm font-semibold">SPARES</span>
              </label>
            </div>
          </div>
        </div>

        {/* Items Table Section */}
        <div className="overflow-x-auto p-2 sm:p-4 lg:p-6 border-t border-slate-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border border-slate-200 bg-white">
              <thead className="bg-slate-100 text-slate-600 sticky top-0">
                <tr>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Item Name</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">HSN</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Qty</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Price</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Discount %</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Dis Amt</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Part No</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">UOM</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Amount</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Net Amt</th>
                  <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-slate-50 border-t border-slate-200">
                  <td className="p-1 sm:p-2">
                    <input
                      value={inputItem.itemName}
                      onChange={(e) => setInputItem((prev) => ({ ...prev, itemName: e.target.value }))}
                      className="w-full rounded border p-1 sm:p-2 text-xs sm:text-sm"
                      placeholder="Item"
                    />
                  </td>
                  <td className="p-1 sm:p-2">
                    <input
                      value={inputItem.hsn}
                      onChange={(e) => setInputItem((prev) => ({ ...prev, hsn: e.target.value }))}
                      className="w-full rounded border p-1 sm:p-2 text-xs sm:text-sm"
                      placeholder="HSN"
                    />
                  </td>
                  <td className="p-1 sm:p-2">
                    <input
                      type="number"
                      value={inputItem.qty}
                      onChange={(e) => setInputItem((prev) => ({ ...prev, qty: Number(e.target.value) }))}
                      className="w-full p-1 sm:p-2 rounded border text-xs sm:text-sm"
                    />
                  </td>
                  <td className="p-1 sm:p-2">
                    <input
                      type="number"
                      value={inputItem.price}
                      onChange={(e) => setInputItem((prev) => ({ ...prev, price: Number(e.target.value) }))}
                      className="w-full p-1 sm:p-2 rounded border text-xs sm:text-sm"
                    />
                  </td>
                  <td className="p-1 sm:p-2">
                    <input
                      type="number"
                      value={inputItem.disper}
                      onChange={(e) => setInputItem((prev) => ({ ...prev, disper: Number(e.target.value) }))}
                      className="w-full p-1 sm:p-2 rounded border text-xs sm:text-sm"
                      placeholder="%"
                    />
                  </td>
                  <td className="p-1 sm:p-2">
                    <input
                      type="number"
                      value={inputItem.disamt}
                      onChange={(e) => setInputItem((prev) => ({ ...prev, disamt: Number(e.target.value) }))}
                      className="w-full p-1 sm:p-2 rounded border text-xs sm:text-sm"
                      placeholder="Amt"
                    />
                  </td>
                  <td className="p-1 sm:p-2">
                    <input
                      value={inputItem.partNo}
                      onChange={(e) => setInputItem((prev) => ({ ...prev, partNo: e.target.value }))}
                      className="w-full p-1 sm:p-2 rounded border text-xs sm:text-sm"
                      placeholder="Part"
                    />
                  </td>
                  <td className="p-1 sm:p-2 w-12 sm:w-16">
                    <select
                      value={inputItem.uom}
                      onChange={(e) => setInputItem((prev) => ({ ...prev, uom: e.target.value }))}
                      className="w-[100px] p-1 sm:p-2 rounded border text-xs sm:text-sm"
                    >
                      <option>PCS</option>
                      <option>KG</option>
                      <option>LTR</option>
                    </select>
                  </td>
                  <td className="p-1 sm:p-2 text-xs sm:text-sm">
                    {(inputItem.qty * inputItem.price).toFixed(2)}
                  </td>
                  <td className="p-1 sm:p-2 text-xs sm:text-sm">
                    {(Math.max(0, (inputItem.qty * inputItem.price) - inputItem.disamt)).toFixed(2)}
                  </td>
                  <td className="p-1 sm:p-2">
                    <button
                      onClick={addItem}
                      className="w-full rounded bg-indigo-600 cursor-pointer p-1 sm:p-2 text-white text-xs sm:text-sm font-semibold hover:bg-indigo-700 transition"
                    >
                      ADD
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Dropdown for selecting bill */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 sm:p-3 mt-4 bg-slate-50 rounded-lg">
          
            <div className="relative flex-1 w-full">
              <div className="flex">
                <input
                  type="text"
                  value={selectedBill}
                  onChange={(e) => setSelectedBill(e.target.value)}
className="w-full sm:w-[600px] rounded-l border-2 border-gray-400 px-2 py-1 sm:py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none"                />
                <button
                  onClick={() => setOpenBill(!openBill)}
                  className="px-2 sm:px-3 border-2 border-l-0 border-gray-400 rounded-r bg-gray-100 text-sm"
                >
                  ▼
                </button>
              </div>
              {openBill && (
                <div className="absolute top-full left-0 w-full border-2 border-gray-400 bg-white shadow-lg z-10 mt-1">
                  {options.map((item, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setSelectedBill(item);
                        setOpenBill(false);
                      }}
                      className="px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-gray-100 cursor-pointer text-xs sm:text-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Items Display Table */}
          <div className="mt-4 sm:mt-6">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border border-slate-200 bg-white">
                <thead className="bg-slate-100 text-slate-600 sticky top-0">
                  <tr>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Item Name</th>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Price</th>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Qty</th>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Amount</th>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Dis%</th>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">DisAmt</th>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Part No</th>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">UOM</th>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Net Amt</th>
                    <th className="px-1 sm:px-2 py-2 whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="text-center text-slate-500 p-3 sm:p-4 text-xs sm:text-sm">
                        No items added yet
                      </td>
                    </tr>
                  ) : (
                    items.map((item, idx) => {
                      const amount = Number(item.qty) * Number(item.price);
                      const netAmount = Math.max(0, amount - Number(item.disamt));
                      return (
                        <tr key={idx} className="border-t border-slate-200 hover:bg-slate-50">
                          <td className="px-1 sm:px-2 py-2 text-xs sm:text-sm">{item.itemName}</td>
                          <td className="px-1 sm:px-2 py-2 text-xs sm:text-sm">{item.price}</td>
                          <td className="px-1 sm:px-2 py-2 text-xs sm:text-sm">{item.qty}</td>
                          <td className="px-1 sm:px-2 py-2 text-xs sm:text-sm">{amount.toFixed(2)}</td>
                          <td className="px-1 sm:px-2 py-2 text-xs sm:text-sm">{item.disper}</td>
                          <td className="px-1 sm:px-2 py-2 text-xs sm:text-sm">{item.disamt}</td>
                          <td className="px-1 sm:px-2 py-2 text-xs sm:text-sm">{item.partNo}</td>
                          <td className="px-1 sm:px-2 py-2 text-xs sm:text-sm">{item.uom}</td>
                          <td className="px-1 sm:px-2 py-2 text-xs sm:text-sm font-semibold">{netAmount.toFixed(2)}</td>
                          <td className="px-1 sm:px-2 py-2">
                            <button
                              onClick={() => removeItem(idx)}
                              className="w-full rounded cursor-pointer bg-rose-100 px-1 sm:px-2 py-1 text-rose-600 text-xs sm:text-sm font-semibold hover:bg-rose-200 transition"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Summary Section */}
        <div className="space-y-3 sm:space-y-4 border-t border-slate-200 p-2 sm:p-4 lg:p-6 bg-slate-50">
          {/* Row 1: Discount, Total, Transport, Taxable */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
            <button
              onClick={clearSummary}
              className="col-span-2 sm:col-span-1 h-10 cursor-pointer rounded-lg bg-rose-500 px-2 sm:px-3 py-2 text-xs font-semibold text-white hover:bg-rose-600 transition"
            >
              CLEAR
            </button>
            <div className="col-span-1">
              <label className="text-xs text-slate-500 block mb-1">Discount</label>
              <input
                type="number"
                value={discountSummary}
                onChange={(e) => setDiscountSummary(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="col-span-1">
              <label className="text-xs text-slate-500 block mb-1">Total</label>
              <input
                type="number"
                value={totalSummary}
                onChange={(e) => setTotalSummary(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="col-span-1">
              <label className="text-xs text-slate-500 block mb-1">Transport</label>
              <input
                type="number"
                value={transport}
                onChange={(e) => setTransport(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="col-span-1">
              <label className="text-xs text-slate-500 block mb-1">Taxable</label>
              <input
                type="number"
                value={taxableSummary}
                onChange={(e) => setTaxableSummary(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Row 2: Tax fields and Grand Total */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-7 gap-2 sm:gap-3">
            <button
              onClick={calculateGrandTotal}
              className="col-span-2 sm:col-span-1 h-10 cursor-pointer rounded-lg bg-indigo-600 px-2 sm:px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition"
            >
              TOTAL
            </button>
            
            <div className="col-span-1">
              <label className="text-xs font-bold text-slate-500 block mb-1">CGST</label>
              <input
                type="number"
                value={cost}
                onChange={(e) => setCost(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            <div className="col-span-1">
              <label className="text-xs font-bold text-slate-500 block mb-1">SGST</label>
              <input
                type="number"
                value={sgst}
                onChange={(e) => setSgst(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            <div className="col-span-1">
              <label className="text-xs font-bold text-slate-500 block mb-1">IGST</label>
              <input
                type="number"
                value={igst1}
                onChange={(e) => setIgst1(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            <div className="col-span-1">
              <label className="text-xs font-bold text-slate-500 block mb-1">Round Off</label>
              <input
                type="number"
                value={roundOff}
                onChange={(e) => setRoundOff(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            <div className="col-span-2 sm:col-span-1 lg:col-span-1">
              <label className="text-xs font-bold text-slate-500 block mb-1">Grand Total</label>
              <input
                type="number"
                value={grandTotal}
                onChange={(e) => setGrandTotal(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none font-semibold bg-blue-50"
              />
            </div>
          </div>

          {/* Row 3: Bill selection */}
        <div className="flex items-center gap-2 mt-2 sm:mt-3">
  <label className="block text-xs sm:text-sm font-semibold uppercase tracking-wide whitespace-nowrap">
    SELECT BILL NO TO VIEW / MODIFY
  </label>
  <div className="relative w-full sm:w-[300px]">
    <div className="flex">
      <input
        type="text"
        value={billToView}
        onChange={(e) => setBillToView(e.target.value)}
        placeholder="Enter bill no"
        className="flex-1 rounded-l-md border   px-2 sm:px-3 py-2 text-xs sm:text-sm   focus:outline-none"
      />
      <button
        onClick={() => setOpenBillDropdown(!openBillDropdown)}
        className="px-3 border border-l-0  rounded-r-md "
      >
        ▼
      </button>
    </div>
    {openBillDropdown && (
      <div className="absolute z-10 mt-1 w-full bg-white border rounded-md shadow-lg">
        {billOptions.map((item, i) => (
          <div
            key={i}
            onClick={() => {
              setBillToView(item);
              setOpenBillDropdown(false);
            }}
            className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
          >
            {item}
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

export default PerformInvoice;
import { ArrowLeft, Save, Trash2, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const TaxPurchaseEntry = () => {

  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  const handleDeleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // Get current date and time function
  const getCurrentDateTime = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const now = new Date();
    const dayName = days[now.getDay()];
    const month = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();
    
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    const formattedMinutes = minutes.toString().padStart(2, '0');
    
    return `${dayName}, ${month} ${date}, ${year} | ${hours}:${formattedMinutes} ${ampm} IST`;
  };

  // Financial summary
  const [formData, setFormData] = useState({
    subTotal: '0.00',
    otherChargeType: '',
    chargeAmount: '0',
    discountAmount: '0.00',
    cgstPercent: '9',
    sgstPercent: '9',
    igstPercent: '0',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Calculate amounts
  const subTotalNum = parseFloat(formData.subTotal) || 0;
  const chargeAmountNum = parseFloat(formData.chargeAmount) || 0;
  const discountAmountNum = parseFloat(formData.discountAmount) || 0;
  const cgstPercentNum = parseFloat(formData.cgstPercent) || 0;
  const sgstPercentNum = parseFloat(formData.sgstPercent) || 0;
  const igstPercentNum = parseFloat(formData.igstPercent) || 0;

  const taxableAmount = subTotalNum + chargeAmountNum - discountAmountNum;
  const cgstAmount = (taxableAmount * cgstPercentNum) / 100;
  const sgstAmount = (taxableAmount * sgstPercentNum) / 100;
  const igstAmount = (taxableAmount * igstPercentNum) / 100;
  
  const totalAfterTax = taxableAmount + cgstAmount + sgstAmount + igstAmount;
  const roundedTotal = Math.round(totalAfterTax);
  const roundOff = roundedTotal - totalAfterTax;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content - grows to fill space */}
      <div className="flex-1 p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/purchase")}
              className="flex items-center gap-2 border px-3 py-1.5 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft size={16}/> Back
            </button>

            <div>
              <h2 className="text-xl font-semibold">Tax Purchase Entry</h2>
              <p className="text-sm text-gray-500">
                Record GST-compliant purchase invoices
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="border px-3 py-1.5 rounded-lg">New</button>
            <button className="border px-3 py-1.5 rounded-lg">Edit</button>
            <button className="bg-black text-white px-3 py-1.5 rounded-lg flex items-center gap-1">
              <Save size={16}/> Save
            </button>
            <button className="bg-red-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-1">
              <Trash2 size={16}/> Delete
            </button>
          </div>
        </div>

        {/* Invoice Details */}
        <div className="bg-white p-5 rounded-xl border">
          <h3 className="text-sm font-semibold text-gray-600 mb-4">
            INVOICE DETAILS
          </h3>

          <div className="grid grid-cols-[42%_27%_27%] gap-4">
            <div>
              <label className="text-sm">Supplier Name</label>
              <select defaultValue="" className="w-full mt-1 p-2 rounded-lg bg-gray-100">
                <option value="" disabled hidden>Select supplier..</option>
                <option value="SHAMMAH ELECTRONICS">SHAMMAH ELECTRONICS</option>
                <option value="Tech Solutions Ltd">Tech Solutions Ltd</option>
                <option value="Electronics Hub">Electronics Hub</option>
                <option value="Component Suppliers Inc">Component Suppliers Inc</option>
                <option value="PCB Solutions Pvt Ltd">PCB Solutions Pvt Ltd</option>
              </select>
            </div>

            <div>
              <label className="text-sm">Bill No</label>
              <input type="text" placeholder="e.g. INV-001"
                className="w-full mt-1 p-2 rounded-lg bg-gray-100"/>
            </div>

            <div>
              <label className="text-sm">Entry Date</label>
              <input type="date" className="w-full mt-1 p-2 rounded-lg bg-gray-100"/>
            </div>
          </div>
          
          <div className="grid grid-cols-5 gap-4 mt-4">
            <div>
              <label className="text-sm">Order No</label>
              <input className="w-full mt-1 p-2 rounded-lg bg-gray-100"/>
            </div>

            <div>
              <label className="text-sm">Order Date</label>
              <input type="date" className="w-full mt-1 p-2 rounded-lg bg-gray-100"/>
            </div>

            <div>
              <label className="text-sm">Despatch</label>
              <input placeholder="Despatch via"
                className="w-full mt-1 p-2 rounded-lg bg-gray-100"/>
            </div>

            <div>
              <label className="text-sm">Due Days</label>
              <input type="number" className="w-full mt-1 p-2 rounded-lg bg-gray-100"/>
            </div>

            <div>
              <label className="text-sm">Due Date</label>
              <input type="date" className="w-full mt-1 p-2 rounded-lg bg-gray-100"/>
            </div>
          </div>
        </div>

        {/* Item Entry */}
        <div className="bg-white p-5 rounded-xl border">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-gray-600">ITEM ENTRY</h3>
            <div className="flex gap-4 font-bold text-md">
              <p className="text-gray-600 text-sm font-normal">Item Type:</p>
              <label><input type="radio" name="type" defaultChecked/> Service</label>
              <label><input type="radio" name="type"/> Spares</label>
              <label><input type="radio" name="type"/> Pur Items</label>
            </div>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-6 gap-4 items-end">
            <div className="col-span-2">
              <label className="text-sm font-bold">Description</label>
              <select defaultValue="" className="w-full mt-1 p-2 rounded-lg bg-gray-100">
                <option value="" disabled hidden>Select Item..</option>
                <option>PCB Repair Service</option>
                <option>PCB Assembly Service</option>
                <option>Component Testing Service</option>
                <option>Rework Service</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-bold">Price (₹)</label>
              <input type="number" defaultValue={0}
                className="w-full mt-1 p-2 rounded-lg bg-gray-100"/>
            </div>

            <div>
              <label className="text-sm font-bold">Quantity</label>
              <input type="number" defaultValue={0}
                className="w-full mt-1 p-2 rounded-lg bg-gray-100"/>
            </div>

            <div>
              <label className="text-sm font-bold">UOM</label>
              <select className="w-full mt-1 p-2 rounded-lg border border-gray-300 bg-white">
                <option value="" disabled selected>UOM</option>
                <option>Nos</option>
                <option>Kg</option>
                <option>Ltr</option>
                <option>Mtr</option>
                <option>Pcs</option>
                <option>Set</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-bold">HSN Code</label>
              <input className="w-full mt-1 p-2 rounded-lg bg-gray-100" placeholder="HSN"/>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-3 mt-4 mb-4">
            <button className="border px-3 py-1.5 rounded-lg">Clear</button>
            <button className="bg-black text-white px-3 py-1.5 rounded-lg flex items-center gap-1">
              <Plus size={16}/> Add Item
            </button>
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-xl border overflow-hidden">
            <table className="w-full text-sm text-center">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="py-2">S.NO</th>
                  <th>DESCRIPTION</th>
                  <th>PRICE</th>
                  <th>QTY</th>
                  <th>AMOUNT</th>
                  <th>UOM</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-6 text-gray-400">
                      No items added yet — select an item above and click <b>Add Item</b>.
                    </td>
                  </tr>
                ) : (
                  items.map((item, index) => (
                    <tr key={index} className="border-t">
                      <td>{index + 1}</td>
                      <td>{item.description}</td>
                      <td>₹ {item.price}</td>
                      <td>{item.qty}</td>
                      <td>₹ {item.amount}</td>
                      <td>{item.uom}</td>
                      <td>
                        <button onClick={() => handleDeleteItem(index)} className="text-red-500">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* FINANCIAL SUMMARY */}
        <div className="w-full bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <div className="bg-gray-50 px-8 py-4 border-b border-gray-200">
            <h2 className="text-sm font-semibold text-gray-800">FINANCIAL SUMMARY</h2>
          </div>

          <div className="p-8">
            {/* CHARGES & DEDUCTIONS Section */}
            <div className="mb-10">
              <h3 className="text-md font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">CHARGES & DEDUCTIONS</h3>
              
              <div className="grid grid-cols-2 gap-8 mb-6">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sub Total</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                      <input
                        type="text"
                        name="subTotal"
                        value={formData.subTotal}
                        onChange={handleChange}
                        className="w-full pl-7 pr-3 py-2.5 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Other Charges</label>
                    <select
                      name="otherChargeType"
                      value={formData.otherChargeType}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-md bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                    >
                      <option value="" hidden disabled>Select type</option>
                      <option value="Delivery">Freight</option>
                      <option value="Packing">Packing</option>
                      <option value="Service">Insurence</option>
                      <option value="Handling">Loading</option>
                      <option value="others">others</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Charge Amount (₹)</label>
                    <input
                      type="text"
                      name="chargeAmount"
                      value={formData.chargeAmount}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Discount (%)</label>
                    <input
                      type="text"
                      name="discountPercent"
                      value={formData.discountPercent}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-2">Discount Amount (₹)</label>
                <input
                  type="text"
                  name="discountAmount"
                  value={formData.discountAmount}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>

            {/* TAX BREAKDOWN Section */}
            <div className="mb-10">
              <h3 className="text-md font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">TAX BREAKDOWN</h3>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CGST %</label>
                    <input
                      type="text"
                      name="cgstPercent"
                      value={formData.cgstPercent}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SGST %</label>
                    <input
                      type="text"
                      name="sgstPercent"
                      value={formData.sgstPercent}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">IGST %</label>
                    <input
                      type="text"
                      name="igstPercent"
                      value={formData.igstPercent}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CGST Amount</label>
                    <div className="px-3 py-2.5 border border-gray-200 rounded-md bg-gray-50 text-sm">
                      ₹ {cgstAmount.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SGST Amount</label>
                    <div className="px-3 py-2.5 border border-gray-200 rounded-md bg-gray-50 text-sm">
                      ₹ {sgstAmount.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">IGST Amount</label>
                    <div className="px-3 py-2.5 border border-gray-200 rounded-md bg-gray-50 text-sm">
                      ₹ {igstAmount.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Round Off and Grand Total */}
            <div className="flex justify-end pt-6 border-t border-gray-200 mt-6">
              <div className="w-80">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-base font-medium text-gray-700">Round Off</span>
                  <span className="text-base font-medium">
                    {roundOff >= 0 ? '+' : ''}{roundOff.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-4">
                  <button className="text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md transition-colors">
                    GRAND TOTAL
                  </button>
                  <span className="text-2xl font-bold text-gray-900">
                    ₹ {roundedTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Existing Record */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-5">
          <div className="flex items-center gap-2 text-orange-600 font-semibold mb-1">
            ✏️ Edit Existing Record
          </div>
          <p className="text-sm text-orange-500 mb-4">
            Select a supplier and S.No to load and edit a previously saved entry.
          </p>

          <div className="grid grid-cols-3 gap-4 items-end">
            <div>
              <label className="text-sm font-medium text-gray-700">Select Supplier Name</label>
              <select className="w-full mt-1 px-3 py-2.5 rounded-lg bg-gray-100 border border-gray-200">
                <option value="" disabled selected hidden>Select supplier</option>
                <option>SHAMMAH ELECTRONICS</option>
                <option>Tech Solutions Ltd</option>
                <option value="Electronics Hub">Electronics Hub</option>
                <option value="Component Suppliers Inc">Component Suppliers Inc</option>
                <option value="PCB Solutions Pvt Ltd">PCB Solutions Pvt Ltd</option>
              </select>
            </div>

            <div className="flex justify-center">
              <button className="flex items-center gap-2 border border-orange-400 text-orange-600 px-4 py-2 rounded-lg hover:bg-orange-100 transition">
                🔍 Show Records
              </button>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Select S.No</label>
              <select className="w-full mt-1 px-3 py-2.5 rounded-lg bg-gray-100 border border-gray-200">
                <option value="" disabled selected hidden>Select record</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-6 pb-4 border-t border-gray-200 bg-white">
        <div className="flex justify-between items-center text-sm text-gray-500 px-6">
          <div>
            <span className="font-medium">Admin User</span>
            <span className="mx-2">|</span>
            <span>{getCurrentDateTime()}</span>
          </div>
          <div>
            © 2026 PCB Service ERP. Version 1.0.
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxPurchaseEntry;
import { useNavigate } from 'react-router-dom';
import React from "react";      
import { ArrowLeft, Plus, Download, Search } from "lucide-react";
import Purchasereportform from '../../forms/purchasereportform';

const Purchasereport = () => {
  const navigate = useNavigate();
  const [showform, setShowform] = React.useState(false);
  
  // State for report filters
  const [filters, setFilters] = React.useState({
    fromDate: "",
    toDate: "",
    partyType: "All Party",
    supplierName: ""
  });
  
  // State for report data
  const [reportData, setReportData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [showReportForm, setShowReportForm] = React.useState(false);

  // Sample suppliers list
  const suppliers = [
    "ABC Electronics Pvt Ltd",
    "XYZ Components Ltd", 
    "Global Parts Supplier",
    "Prime Distributors"
  ];

  // Function to get current date and time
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

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle generate report
  const generateReport = () => {
    setLoading(true);
    
    // Validate dates
    if (!filters.fromDate || !filters.toDate) {
      alert("Please select both From Date and To Date");
      setLoading(false);
      return;
    }
    
    // Simulate API call to fetch report data
    setTimeout(() => {
      const sampleData = [
        { sno: 1, billNo: "PO-2024-001", supplierName: "ABC Enterprises", date: "2024-03-15", amount: "₹25,000" },
        { sno: 2, billNo: "PO-2024-002", supplierName: "XYZ Traders", date: "2024-03-16", amount: "₹42,500" },
        { sno: 3, billNo: "PO-2024-003", supplierName: "ABC Enterprises", date: "2024-03-18", amount: "₹18,750" },
        { sno: 4, billNo: "PO-2024-004", supplierName: "PQR Industries", date: "2024-03-20", amount: "₹67,200" },
        { sno: 5, billNo: "PO-2024-005", supplierName: "LMN Corporation", date: "2024-03-22", amount: "₹33,400" },
      ];
      
      // Filter based on supplier selection
      let filteredData = sampleData;
      if (filters.partyType === "Party Wise" && filters.supplierName && filters.supplierName !== "All Suppliers") {
        filteredData = sampleData.filter(item => item.supplierName === filters.supplierName);
      }
      
      setReportData(filteredData);
      setLoading(false);
    }, 500);
  };

  // Handle download report
  const downloadReport = () => {
    if (reportData.length === 0) {
      alert("No data to download. Generate report first.");
      return;
    }
    
    // Create CSV content
    const headers = ["S.NO", "BILL NO", "SUPPLIER NAME", "DATE", "AMOUNT"];
    const csvRows = [
      headers.join(","),
      ...reportData.map(row => 
        [row.sno, row.billNo, row.supplierName, row.date, row.amount].join(",")
      )
    ];
    
    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `purchase_report_${filters.fromDate}_to_${filters.toDate}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Calculate total amount
  const totalAmount = reportData.reduce((total, item) => {
    const amount = parseInt(item.amount.replace(/[^0-9]/g, ""));
    return total + amount;
  }, 0);

  return (

    <div className="min-h-screen flex flex-col">
      {/* Main Content - grows to fill space */}
      <div className="flex-1">
        {/* Header Section */}
        <div className="mb-6">
          <div className="flex items-center gap-6">
            {/* Back Button */}
            <button
              onClick={() => navigate("/purchase")}
              className="flex items-center gap-2 px-4 py-2 border rounded-xl bg-white hover:bg-gray-50 text-[15px] font-medium"
            >
              <ArrowLeft size={16}/>
              Back to Purchase Module
            </button>

            {/* HEADING */}
            <div>
              <h2 className="text-[24px] font-semibold text-[#101828]">
                Purchase Report
              </h2>
              <p className="text-[14px] text-[#667085] mt-1">
                Generate and view purchase reports
              </p>
            </div>
          </div>
          
          {/* Download Button */}
          {reportData.length > 0 && (
            <button
              onClick={downloadReport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 text-[14px] font-medium"
            >
              <Download size={16}/>
              Download Report
            </button>
          )}
        </div>

        {/* Report Filter Form */}
        <div className="bg-white rounded-xl border p-5 mb-6">
          <h3 className="text-[16px] font-semibold text-[#101828] mb-4">Filter Options</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* From Date */}
            <div>
              <label className="block text-[12px] font-medium text-[#667085] mb-1">
                FROM DATE
              </label>
              <input
                type="date"
                name="fromDate"
                value={filters.fromDate}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* To Date */}
            <div>
              <label className="block text-[12px] font-medium text-[#667085] mb-1">
                TO DATE
              </label>
              <input
                type="date"
                name="toDate"
                value={filters.toDate}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Party Selection */}
            <div>
              <label className="block text-[12px] font-medium text-[#667085] mb-1">
                PARTY SELECTION
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="partyType"
                    value="Party Wise"
                    checked={filters.partyType === "Party Wise"}
                    onChange={handleFilterChange}
                    className="w-4 h-4"
                  />
                  <span className="text-[14px]">Party Wise</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="partyType"
                    value="All Party"
                    checked={filters.partyType === "All Party"}
                    onChange={handleFilterChange}
                    className="w-4 h-4"
                  />
                  <span className="text-[14px]">All Party</span>
                </label>
              </div>
            </div>

            {/* Supplier Name */}
            <div>
              <label className="block text-[12px] font-medium text-[#667085] mb-1">
                NAME
              </label>
           <select
  name="supplierName"
  value={filters.supplierName || ""}
  onChange={handleFilterChange}
  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <option value="" disabled hidden>
    Select supplier
  </option>
  {suppliers.map((supplier, index) => (
    <option key={index} value={supplier}>
      {supplier}
    </option>
  ))}
</select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-5">
            <button
              onClick={generateReport}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Search size={16}/>
                  Generate Report
                </>
              )}
            </button>
            
            <button
              onClick={() => {
                setFilters({ fromDate: "", toDate: "", partyType: "All Party", supplierName: "" });
                setReportData([]);
              }}
              className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
          </div>
          
          <p className="text-[12px] text-[#667085] mt-4">
            Select date range and click "Generate Report" to view purchase details
          </p>
        </div>

        {/* Report Table */}
        <div className='bg-white rounded-xl border h-[70vh] overflow-y-auto p-5'>
          {reportData.length === 0 && !loading ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <p className="text-[14px]">No data to display</p>
              <p className="text-[12px] mt-1">Select filters and click Generate Report</p>
            </div>
          ) : (
            <>
              <table className='w-full'>
                <thead className="sticky top-0 bg-white">
                  <tr className='border-b border-gray-200'>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">S.NO</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">BILL NO</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">SUPPLIER NAME</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">DATE</th>
                    <th className="text-right py-3 px-4 text-xs font-medium text-gray-500">AMOUNT</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.map((item) => (
                    <tr key={item.sno} className='border-b border-gray-100 hover:bg-gray-50 transition-colors'>
                      <td className="py-3 px-4 text-sm text-gray-600">{item.sno}</td>
                      <td className="py-3 px-4 text-sm text-gray-600 font-medium">{item.billNo}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{item.supplierName}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{item.date}</td>
                      <td className="py-3 px-4 text-sm text-gray-600 text-right font-medium">{item.amount}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="sticky bottom-0 bg-gray-50 border-t border-gray-200">
                  <tr>
                    <td colSpan="4" className="py-3 px-4 text-sm font-semibold text-gray-700 text-right">
                      Total Amount:
                    </td>
                    <td className="py-3 px-4 text-sm font-bold text-blue-600 text-right">
                      ₹{totalAmount.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </>
          )}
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
          <div>
            © 2026 PCB Service ERP. Version 1.0.
          </div>
        </div>
      </div>

      {/* Purchase Report Form Modal (if needed) */}
      {showform && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowform(false)}
              className="float-right text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <Purchasereportform onClose={() => setShowform(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Purchasereport;
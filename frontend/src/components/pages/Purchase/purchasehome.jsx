import React from "react";
import {
  ShoppingCart,
  FileText,
  Receipt,
  Wallet,
  ClipboardCheck,
  CreditCard,
  FileBarChart,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/* 🔹 Card Component */
const PurchaseCard = ({
  title,
  description,
  icon: Icon,
  bgColor,
  iconColor,
  onClick,
  isDropdown,
}) => {
  return (
    <div className="flex items-center justify-between gap-5 p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md hover:border-blue-200 transition-all group">
      
      {/* Left Content */}
      <div className="flex items-center gap-5">
        <div
          className={`flex items-center justify-center w-14 h-14 rounded-xl ${bgColor}`}
        >
          <Icon size={26} className={iconColor} />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
            {title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        </div>
      </div>

      {/* Right Button */}
      <button
        onClick={onClick}
        className={`px-4 py-2 text-sm rounded-lg transition ${
          isDropdown
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-gray-100 hover:bg-gray-200"
        }`}
      >
        {isDropdown ? "View" : "Open"}
      </button>
    </div>
  );
};

/* 🔹 Main Component */
const Purchase = () => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = React.useState(false);

  const purchaseOptions = [
    {
      title: "Purchase item",
      description: "Record item purchases",
      icon: ShoppingCart,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      action: () => navigate("/purchase/stock"),
    },
    {
      title: "Debit Note",
      description: "Issue debit notes for suppliers",
      icon: Receipt,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      action: () => navigate("/purchase/debit"),
    },
    {
      title: "Tax Purchase Entry",
      description: "GST purchase entries",
      icon: ClipboardCheck,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      action: () => navigate("/purchase/tax"),
    },
    {
      title: "Supplier advance",
      description: "Track advance payments",
      icon: Wallet,
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      action: () => navigate("/purchase/supplier"),
    },
    {
      title: "Purchase Order",
      description: "Manage purchase orders",
      icon: FileText,
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
      action: () => navigate("/purchase/orders"),
    },
    {
      title: "Purchase Report",
      description: "View purchase reports",
      icon: FileBarChart,
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
      isDropdown: true,
    },
    {
      title: "Bilwise Payment",
      description: "Bil-wise payment tracking",
      icon: CreditCard,
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
      action: () => navigate("/purchase/bill"),
    },
  ];

  const dropdownItems = [
    { name: "PO Format", path: "/purchase/po-format" },
    { name: "Purchase Report", path: "/purchase/report" },
    { name: "Supplier Ledger", path: "/purchase/supplier-ledger" },
    { name: "Monthly Report", path: "/purchase/monthly" },
    { name: "Payment Format", path: "/purchase/payment-format" },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Purchase Module
        </h1>
        <p className="text-gray-500 mt-2 text-lg">
          Manage purchases, suppliers and payments
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
        {purchaseOptions.map((option, index) => (
          <div key={index} className="relative w-full">
            
            <PurchaseCard
              title={option.title}
              description={option.description}
              icon={option.icon}
              bgColor={option.bgColor}
              iconColor={option.iconColor}
              isDropdown={option.isDropdown}
              onClick={() => {
                if (option.isDropdown) {
                  setOpenDropdown(!openDropdown);
                } else {
                  option.action();
                }
              }}
            />

            {/* 🔽 Dropdown */}
            {option.isDropdown && openDropdown && (
              <div
                className="
                  absolute top-full mt-3
                  left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0
                  w-[90%] md:w-[300px]
                  bg-white border border-gray-200
                  rounded-xl shadow-lg z-50 overflow-hidden
                "
              >
                {dropdownItems.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      navigate(item.path);
                      setOpenDropdown(false);
                    }}
                    className="
                      w-full text-left px-4 py-3
                      text-gray-700 text-sm
                      hover:bg-blue-50 hover:text-blue-600
                      transition
                    "
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Purchase;
import React from "react";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";
import { Filter, MoreHorizontal } from "lucide-react";

/* ------------------ DATA ------------------ */

const referrerList = [
  { name: "Dribbble", value: 227459, percent: 43, color: "#EA4C89" },
  { name: "Instagram", value: 142823, percent: 27, color: "#E1306C" },
  { name: "Behance", value: 89935, percent: 11, color: "#1769FF" },
  { name: "Google", value: 37028, percent: 7, color: "#4285F4" },
];

const barData = [
  { name: "Behance", value: 40 },
  { name: "Dribbble", value: 90 },
  { name: "Google", value: 55 },
  { name: "Instagram", value: 70 },
];

/* ------------------ COMPONENT ------------------ */

const DealsSection = () => {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* LEFT CARD */}
      <div className="bg-white rounded-2xl border p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="grid grid-cols-2 gap-1">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-2 h-2 bg-gray-400 rounded-sm" />
            ))}
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <Filter size={16} />
            Filters
          </div>
        </div>

        <div className="space-y-4">
          {referrerList.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: item.color }}
              >
                {item.name[0]}
              </div>

              <div className="flex-1">
                <p className="text-sm text-gray-700">{item.name}</p>
              </div>

              <p className="text-sm font-semibold text-gray-900">
                ${item.value.toLocaleString()}
              </p>

              <p className="text-xs text-gray-400 w-8 text-right">
                {item.percent}%
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT CARD */}
      <div className="bg-white rounded-2xl border p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-1.5 h-4 bg-gray-300 rounded-sm"
              />
            ))}
          </div>

          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <Filter size={16} />
            Filters
          </div>
        </div>

        {/* ICON FILTERS */}
        <div className="flex justify-center gap-3 mb-4">
          {["D", "B", "G", "I"].map((icon, i) => (
            <div
              key={i}
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-semibold ${
                i === 1
                  ? "bg-pink-500 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {icon}
            </div>
          ))}
          <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
            <MoreHorizontal size={18} />
          </div>
        </div>

        {/* BAR CHART */}
        <ResponsiveContainer width="100%" height={170}>
          <BarChart data={barData}>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
            />
            <Tooltip />
            <Bar
              dataKey="value"
              fill="#F472B6"
              radius={[8, 8, 0, 0]}
              barSize={28}
            />
          </BarChart>
        </ResponsiveContainer>

        <p className="text-center text-sm text-gray-500 mt-3">
          Deals amount <br />
          <span className="text-gray-400">
            by referrer category ▾
          </span>
        </p>
      </div>
    </div>
  );
};

export default DealsSection;

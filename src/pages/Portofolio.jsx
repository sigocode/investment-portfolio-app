import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

export default function Portfolio() {
  const [equityData, setEquityData] = useState([]);
  const [returns, setReturns] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Load Excel once
  useEffect(() => {
    async function loadData() {
  console.log("Fetching Excel...");
  const response = await fetch("/data/nav-report.xlsx");
  const arrayBuffer = await response.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: "array" });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const json = XLSX.utils.sheet_to_json(sheet, { range: 5 }); 
      console.log("Excel JSON:", json);
      if (json.length > 0) {
        console.log("First row keys:", Object.keys(json[0]));
      }

      let navDateKey = "NAV Date";
      let navRsKey = "NAV (Rs)";
      if (json.length > 0) {
        const keys = Object.keys(json[0]);
        navDateKey = keys.find(k => k.trim().toLowerCase().includes("nav date")) || navDateKey;
        navRsKey = keys.find(k => k.trim().toLowerCase().includes("nav (rs")) || navRsKey;
        console.log("Using keys:", navDateKey, navRsKey);
      }
      let data = json
        .filter(row => row[navDateKey] && row[navRsKey])
        .map((row) => {
          let d;
          if (typeof row[navDateKey] === "number") {
            d = XLSX.SSF.parse_date_code(row[navDateKey]);
            d = new Date(d.y, d.m - 1, d.d);
          } else {
            d = new Date(row[navDateKey]);
          }
          if (isNaN(d)) return null;
          return {
            date: d.toISOString().slice(0, 10),
            nav: Number(row[navRsKey]),
          };
        })
        .filter(Boolean);
      console.log("Parsed NAV data:", data);

      // Sort
      data = data.sort((a, b) => new Date(a.date) - new Date(b.date));

      // Drawdown (NAV only)
      if (data.length === 0) {
        setEquityData([]);
        setFilteredData([]);
        setFromDate("");
        setToDate("");
        computeReturns([]);
        return;
      }
      let maxNAV = data[0].nav;
      data = data.map((d) => {
        maxNAV = Math.max(maxNAV, d.nav);
        return {
          ...d,
          drawdown: (((d.nav - maxNAV) / maxNAV) * 100).toFixed(2),
        };
      });

  setEquityData(data);
  setFilteredData(data);
  setFromDate(data[0].date);
  setToDate(data[data.length - 1].date);
  console.log("Initial fromDate:", data[0].date, "toDate:", data[data.length - 1].date);
  computeReturns(data);
    }

    loadData();
  }, []);

  // Compute trailing returns for NAV only
  const computeReturns = (data) => {
    if (!data || data.length === 0) {
      setReturns([]);
      return;
    }

    const calcReturn = (arr, key, period) => {
      if (arr.length < 2 || arr.length < period) return "NA";
      const start = arr[arr.length - period][key];
      const end = arr[arr.length - 1][key];
      if (!start || !end) return "NA";
      return (((end / start - 1) * 100).toFixed(1) + "%");
    };

    
    const rows = [
      {
        name: "Focused",
        YTD: "12.3%",
        "1D": "0.2%",
        "1W": "1.1%",
        "1M": "3.4%",
        "3M": "7.8%",
        "6M": "10.2%",
        "1Y": "18.5%",
        "3Y": "45.0%",
        SI: "120.0%",
        DD: "-5.2%",
        MAXDD: "-12.0%",
      },
      {
        name: "NIFTY50",
        YTD: "10.1%",
        "1D": "0.1%",
        "1W": "0.8%",
        "1M": "2.7%",
        "3M": "6.2%",
        "6M": "8.9%",
        "1Y": "15.3%",
        "3Y": "38.0%",
        SI: "100.0%",
        DD: "-4.0%",
        MAXDD: "-10.0%",
      },
      {
        name: "NAV",
        YTD: calcReturn(data, "nav", 250),
        "1D": calcReturn(data, "nav", 1),
        "1W": calcReturn(data, "nav", 5),
        "1M": calcReturn(data, "nav", 21),
        "3M": calcReturn(data, "nav", 63),
        "6M": calcReturn(data, "nav", 126),
        "1Y": calcReturn(data, "nav", 252),
        "3Y": calcReturn(data, "nav", 252 * 3),
        SI: calcReturn(data, "nav", data.length),
        DD: data[data.length - 1]?.drawdown + "%",
        MAXDD:
          Math.min(...data.map((d) => Number(d.drawdown))).toFixed(1) + "%",
      },
    ];

    setReturns(rows);
  };

  // Apply date filter
  const handleFilter = () => {
    if (!fromDate || !toDate) return;
    console.log("Filtering from", fromDate, "to", toDate, "on", equityData.length, "rows");
    const filtered = equityData.filter(
      (d) => d.date >= fromDate && d.date <= toDate
    );
    console.log("Filtered data:", filtered);
    setFilteredData(filtered);
    computeReturns(filtered);
  };

  return (
    <div className="ml-72 p-8">
      <h1 className="text-2xl font-bold mb-6">Portfolios</h1>

      {/* Trailing Returns */}
      <h2 className="text-xl font-semibold mb-4">Trailing Returns</h2>
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">NAME</th>
              <th className="p-2 border">YTD</th>
              <th className="p-2 border">1D</th>
              <th className="p-2 border">1W</th>
              <th className="p-2 border">1M</th>
              <th className="p-2 border">3M</th>
              <th className="p-2 border">6M</th>
              <th className="p-2 border">1Y</th>
              <th className="p-2 border">3Y</th>
              <th className="p-2 border">SI</th>
              <th className="p-2 border">DD</th>
              <th className="p-2 border">MAXDD</th>
            </tr>
          </thead>
          <tbody>
            {returns.map((row, i) => (
              <tr key={i} className="text-center">
                <td className="p-2 border font-medium">{row.name}</td>
                <td className="p-2 border">{row.YTD}</td>
                <td className="p-2 border">{row["1D"]}</td>
                <td className="p-2 border">{row["1W"]}</td>
                <td className="p-2 border">{row["1M"]}</td>
                <td className="p-2 border">{row["3M"]}</td>
                <td className="p-2 border">{row["6M"]}</td>
                <td className="p-2 border">{row["1Y"]}</td>
                <td className="p-2 border">{row["3Y"]}</td>
                <td className="p-2 border">{row.SI}</td>
                <td className="p-2 border">{row.DD}</td>
                <td className="p-2 border">{row.MAXDD}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-gray-500 mt-2">
          Note: Returns above 1 year are annualised.
        </p>
      </div>

      {/* Filters (placed below Trailing Returns like screenshot) */}
      <div className="flex items-center gap-4 mb-6">
        <div>
          <label className="block text-sm">From date</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border p-1 rounded"
          />
        </div>
        <div>
          <label className="block text-sm">To date</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border p-1 rounded"
          />
        </div>
        <button
          onClick={handleFilter}
          className="px-4 py-2 bg-blue-600 text-white rounded mt-5"
        >
          Apply Filter
        </button>
      </div>

      {/* Equity Curve */}
      <h2 className="text-xl font-semibold mb-4">Equity curve</h2>
      <div className="h-72 mb-10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="nav" stroke="green" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Drawdown */}
      <h2 className="text-xl font-semibold mb-4">Drawdown</h2>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="drawdown"
              stroke="red"
              fill="red"
              fillOpacity={0.4}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

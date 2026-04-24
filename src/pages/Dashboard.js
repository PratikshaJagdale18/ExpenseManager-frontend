import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Cards from "../components/Cards";
import Charts from "../components/Charts";
import AddExpense from "../components/AddExpense";
import { Pie, Bar } from "react-chartjs-2";
import ExpenseList from "../components/ExpenseList";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";



ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function Dashboard() {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [monthlyTotal, setMonthlyTotal] = useState(0);
  const [categoryData, setCategoryData] = useState({});
  const [monthlyDataMap, setMonthlyDataMap] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    } else {
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    try {
      const expRes = await API.get("/expenses");
      setExpenses(expRes.data.data);

      const monthBreak = await API.get("/expenses/monthly-breakdown");
setMonthlyDataMap(monthBreak.data.data);
      const month = new Date().getMonth() + 1;
      const year = new Date().getFullYear();

      const monthRes = await API.get(
        `/expenses/monthly?month=${month}&year=${year}`
      );
      setMonthlyTotal(monthRes.data.data);

      const catRes = await API.get("/expenses/category");
      setCategoryData(catRes.data.data);
    } catch (err) {
      alert("Session expired. Please login again.");
      navigate("/");
    }
  };

  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  const pieData = {
  labels: Object.keys(categoryData),
  datasets: [
    {
      data: Object.values(categoryData),

      backgroundColor: [
        "#22c55e", // green
        "#3b82f6", // blue
        "#f59e0b", // orange
        "#ef4444", // red
        "#a855f7", // purple
      ],

      borderWidth: 0,
      hoverOffset: 15,
    },
  ],
};
const pieOptions = {
  plugins: {
    legend: {
      labels: {
        color: "#fff",
      },
    },
  },
};
<Pie data={pieData} options={pieOptions} />
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
                    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const monthlyData = {
  labels: monthNames,
  datasets: [
    {
      label: "Expenses",
      data: monthNames.map((_, i) => monthlyDataMap[i + 1] || 0),

      backgroundColor: "#3b82f6",
      borderRadius: 8,
    },
  ],
};
const barOptions = {
  plugins: {
    legend: {
      labels: {
        color: "#fff",
      },
    },
  },

  scales: {
    x: {
      ticks: {
        color: "#ccc",
      },
      grid: {
        display: false,
      },
    },
    y: {
      ticks: {
        color: "#ccc",
      },
      grid: {
        color: "rgba(255,255,255,0.1)",
      },
    },
  },
};

  return (
   <div className="dashboard">
  <Sidebar />

  <div className="main">
    <Topbar />
<AddExpense refresh={fetchData} />

<ExpenseList expenses={expenses} refresh={fetchData} />
    <Cards
      totalExpense={totalExpense}
      monthlyTotal={monthlyTotal}
      count={expenses.length}
    />

    <Charts pieData={pieData} monthlyData={monthlyData} />
  </div>
</div>
  );
}

export default Dashboard;

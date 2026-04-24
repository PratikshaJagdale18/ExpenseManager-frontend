import { Pie, Bar } from "react-chartjs-2";

function Charts({ pieData, monthlyData }) {

  const pieOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#fff",
        },
      },
    },
  };

  const barOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#fff",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#ccc" },
        grid: { display: false },
      },
      y: {
        ticks: { color: "#ccc" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
  };

  return (
    <div className="charts">

      {/* PIE CHART */}
      <div className="chart-box">
        <h3>Category Breakdown</h3>

        <div style={{ height: "250px" }}>
          <Pie data={pieData} options={pieOptions} />
        </div>
      </div>

      {/* BAR CHART */}
      <div className="chart-box">
        <h3>Monthly Trend</h3>

        <div style={{ height: "250px" }}>
          <Bar data={monthlyData} options={barOptions} />
        </div>
      </div>

    </div>
  );
}

export default Charts;
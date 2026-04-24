import Sidebar from "../components/Sidebar";
import Charts from "../components/Charts";

function Analytics() {
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main">
        <h2>Analytics</h2>

        {/* reuse your charts here */}
        <Charts />
      </div>
    </div>
  );
}

export default Analytics;
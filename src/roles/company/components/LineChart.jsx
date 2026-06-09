import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export function LineChart({ data, title }) {
  const chartData = {
    labels: data.map((d) => d.day),
    datasets: [
      {
        label: title,
        data: data.map((d) => d.count),
        borderColor: "#002A98",
        backgroundColor: "rgba(0, 42, 152, 0.1)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#002A98",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: "rgba(0,0,0,0.05)" } },
      x: { grid: { display: false } },
    },
  };

  return (
    <div className="rounded-2xl bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] ring-1 ring-[var(--color-border)]">
      <h3 className="mb-4 text-lg font-bold text-[var(--color-text-primary)]">
        {title}
      </h3>
      <div className="h-64">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}

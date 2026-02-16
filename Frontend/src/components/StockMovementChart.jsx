import { useEffect, useState } from "react";
import API from "../api/axios";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
} from "chart.js";

// Register required elements for line chart
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
);

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function StockMovementChart() {

    const [chartData, setChartData] = useState(null);

    useEffect(() => {

        const fetchReport = async () => {
            const res = await API.get("/reports/monthly");

            const inData = Array(12).fill(0);
            const outData = Array(12).fill(0);

            res.data.forEach(r => {
                const monthIndex = r._id.month - 1;

                if (r._id.type === "IN")
                    inData[monthIndex] = r.total;

                if (r._id.type === "OUT")
                    outData[monthIndex] = r.total;
            });

            setChartData({
                labels: months,
                datasets: [
                    {
                        label: "Stock IN",
                        data: inData,
                        borderColor: "#16a34a",
                        backgroundColor: "rgba(22,163,74,0.15)",
                        tension: 0.4,
                        fill: true,
                        pointRadius: 4,
                        pointBackgroundColor: "#16a34a"
                    },
                    {
                        label: "Stock OUT",
                        data: outData,
                        borderColor: "#dc2626",
                        backgroundColor: "rgba(220,38,38,0.15)",
                        tension: 0.4,
                        fill: true,
                        pointRadius: 4,
                        pointBackgroundColor: "#dc2626"
                    }
                ]
            });
        };

        fetchReport();
    }, []);

    // chart options (THIS FIXES OVERFLOW)
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "top",
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    precision: 0
                }
            }
        }
    };

    if (!chartData) return <p>Loading chart...</p>;

    return (
        <div className="w-full">
            <h3 className="text-lg font-semibold mb-4">Stock Movement Trend</h3>

            {/* Fixed height container prevents overflow */}
            <div className="relative h-[320px]">
                <Line data={chartData} options={options} />
            </div>
        </div>
    );
}

export default StockMovementChart;

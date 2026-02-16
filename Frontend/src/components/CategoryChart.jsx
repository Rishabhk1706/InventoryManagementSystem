import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryChart({ products }) {

    // count products by category
    const categoryCount = {};

    products.forEach(p => {
        const cat = p.category || "Other";
        categoryCount[cat] = (categoryCount[cat] || 0) + 1;
    });

    const data = {
        labels: Object.keys(categoryCount),
        datasets: [
            {
                data: Object.values(categoryCount),
                backgroundColor: [
                    "#4CAF50",
                    "#2196F3",
                    "#FFC107",
                    "#FF5722",
                    "#9C27B0"
                ]
            }
        ]
    };

    return (
        <div style={{width:"400px"}}>
            <h3>Inventory by Category</h3>
            <Pie data={data} />
        </div>
    );
}

export default CategoryChart;
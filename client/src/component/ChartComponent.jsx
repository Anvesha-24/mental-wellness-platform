import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ChartComponent = ({ dataArray, labelsArray }) => {
  const data = {
    labels: labelsArray, // x-axis labels
    datasets: [
      {
        label: "Number of Items",
        data: dataArray, // y-axis data
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Items Posted by Students",
      },
    },
  };

  return <Bar data={data} options={options} />;
};

export default ChartComponent;

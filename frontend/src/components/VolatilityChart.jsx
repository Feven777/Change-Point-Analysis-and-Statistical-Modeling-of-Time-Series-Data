import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const VolatilityChart = ({ sigmaBefore, sigmaAfter }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!sigmaBefore || !sigmaAfter) return;

    const ctx = canvasRef.current.getContext("2d");

    // Destroy previous chart if exists
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Before Change Point", "After Change Point"],
        datasets: [
          {
            label: "Monthly Volatility",
            data: [sigmaBefore, sigmaAfter],
            backgroundColor: ["#4CAF50", "#F44336"]
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: "Volatility Regime Shift"
          }
        }
      }
    });

  }, [sigmaBefore, sigmaAfter]);

  return (
    <div style={{ height: "300px" }}>
      <canvas ref={canvasRef}></canvas>
    </div>
  );
};

export default VolatilityChart;

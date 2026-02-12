import React from "react";
import VolatilityChart from "./VolatilityChart";

const ResultsCard = ({ data }) => {
  return (
    <div style={styles.card}>
      <h2>Brent Oil Volatility Regime Shift</h2>
      <p><strong>Change Point:</strong> {data.change_point_date}</p>
      <p><strong>Volatility Before:</strong> {data.sigma_before.toFixed(4)}</p>
      <p><strong>Volatility After:</strong> {data.sigma_after.toFixed(4)}</p>
      <p>
        <strong>Increase:</strong> {data.volatility_increase_percent.toFixed(2)}%
      </p>
      <div style={{ marginTop: "30px" }}>
        <VolatilityChart
          sigmaBefore={data.sigma_before}
          sigmaAfter={data.sigma_after}
        />
      </div>
    </div>
  );
};

const styles = {
  card: {
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    backgroundColor: "#ffffff",
    maxWidth: "600px",
    margin: "50px auto",
    textAlign: "center"
  }
};

export default ResultsCard;

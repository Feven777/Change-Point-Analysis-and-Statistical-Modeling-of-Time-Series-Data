import React, { useEffect, useState } from "react";
import axios from "axios";
import ResultsCard from "./components/ResultsCard";

function MyApp() {
  const [results, setResults] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/results")
      .then(response => {
        setResults(response.data);
      })
      .catch(error => {
        console.error("Error fetching results:", error);
      });
  }, []);

  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>
        Brent Oil Change Point Analysis
      </h1>

      {results ? (
        <ResultsCard data={results} />
      ) : (
        <p style={{ textAlign: "center" }}>Loading...</p>
      )}
    </div>
  );
}

export default MyApp;

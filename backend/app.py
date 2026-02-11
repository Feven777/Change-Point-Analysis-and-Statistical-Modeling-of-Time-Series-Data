from flask import Flask, jsonify
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app)

with open("model_results.json", "r") as f:
    model_results = json.load(f)


@app.route("/")
def home():
    return jsonify({"message": "Brent Oil Bayesian API"})


@app.route("/results", methods=["GET"])
def get_results():
    return jsonify(model_results)


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "API running"})


if __name__ == "__main__":
    app.run(debug=True)

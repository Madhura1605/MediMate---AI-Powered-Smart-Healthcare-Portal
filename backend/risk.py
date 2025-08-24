from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier

app = Flask(__name__)
CORS(app)

# Load dataset
df = pd.read_csv('genetic_disease_risk_dataset.csv')

# Label encodings
activity_map = {"low": 0, "moderate": 1, "high": 2}
yesno_map = {"no": 0, "yes": 1}

# Clean and map input data
df['activity_level'] = df['activity_level'].str.lower().map(activity_map)
df['smoking'] = df['smoking'].str.lower().map(yesno_map)
df['alcohol'] = df['alcohol'].str.lower().map(yesno_map)
df['family_history'] = df['family_history'].str.lower().map(yesno_map)
df['genetic_disease_risk'] = df['genetic_disease_risk'].astype(str).str.strip().str.lower()

# Drop rows where disease label is 'nan'
df = df[df['genetic_disease_risk'] != 'nan']

# Encode disease labels
disease_names = sorted(df['genetic_disease_risk'].unique())
disease_labels = {i: disease.title() for i, disease in enumerate(disease_names)}
disease_reverse_map = {v.lower(): k for k, v in disease_labels.items()}
df['label'] = df['genetic_disease_risk'].map(disease_reverse_map)

# Prepare training data
X = df[['age', 'height', 'weight', 'activity_level', 'smoking', 'alcohol', 'family_history']]
y = df['label']
model = RandomForestClassifier()
model.fit(X, y)

@app.route('/predict_risk', methods=['POST'])
def predict_risk():
    data = request.json
    try:
        # Read input
        age = int(data['age'])
        height = int(data['height'])
        weight = int(data['weight'])
        activity_level = activity_map.get(data['activityLevel'].lower(), 0)
        smoking = yesno_map.get(data['smoking'].lower(), 0)
        alcohol = yesno_map.get(data['alcohol'].lower(), 0)
        family_history = yesno_map.get(data['familyHistory'].lower(), 0)

        features = [[age, height, weight, activity_level, smoking, alcohol, family_history]]
        probs = model.predict_proba(features)[0]

        top_idx = int(np.argmax(probs))
        top_prediction = disease_labels[top_idx]

        all_predictions = sorted([
            {"disease": disease_labels[int(i)], "probability": float(p)}
            for i, p in enumerate(probs)
        ], key=lambda x: x["probability"], reverse=True)

        return jsonify({
            "prediction": top_prediction,
            "probabilities": all_predictions
        })

    except Exception as e:
        print("Error:", e)
        return jsonify({"error": "Prediction failed"}), 400

if __name__ == '__main__':
    app.run(debug=True)

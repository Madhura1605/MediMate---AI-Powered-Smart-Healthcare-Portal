from flask import Flask, request, jsonify
import joblib
import numpy as np
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

model = joblib.load("disease_predictor_model.pkl")
le = joblib.load("label_encoder.pkl")
df = pd.read_csv("improved_disease_dataset.csv")
symptom_list = list(df.columns[:-1])  # Exclude the 'disease' column

# Unique symptoms that map directly to diseases
unique_symptom_disease_map = {
    'loss_of_smell': 'covid',
    'chest_pain': 'pneumonia',
    'rash': 'measles',
    'abdominal_pain': 'typhoid',
    'chills': 'malaria',
    'sneezing': 'common_cold',
}

disease_special_symptoms = {
    'flu': ['fever', 'cough', 'fatigue'],
    'malaria': ['chills', 'sweating', 'vomiting'],
    'typhoid': ['fever', 'abdominal_pain', 'headache'],
    'covid': ['loss_of_smell', 'fever', 'fatigue'],
    'pneumonia': ['chest_pain', 'breathlessness', 'fever'],
    'common_cold': ['cough', 'sneezing', 'runny_nose'],
}

symptom_advice = {
    'fever': "Stay hydrated and take adequate rest. Monitor your temperature regularly.",
    'cough': "Use warm fluids, avoid cold drinks, and try steam inhalation.",
    'headache': "Get proper sleep and avoid screen overuse. Try relaxing in a dark room.",
    'runny_nose': "Use saline nasal spray and stay warm.",
    'fatigue': "Ensure a protein-rich diet and avoid overexertion. Get proper rest.",
    'vomiting': "Drink ORS or electrolyte solutions. Avoid spicy or oily food.",
    'rash': "Avoid scratching. Use gentle lotion and wear loose cotton clothes.",
    'chest_pain': "If persistent, seek immediate medical help. Avoid exertion.",
    'shortness_of_breath': "Stay calm, avoid crowded places, and consult a doctor if severe.",
    'loss_of_smell': "Monitor for COVID-like symptoms and isolate if needed.",
    'joint_pain': "Take warm baths and avoid heavy activity. Gentle stretching may help.",
    'sore_throat': "Gargle with warm salt water and avoid cold foods.",
    'diarrhea': "Drink plenty of fluids, eat light food, and maintain hygiene.",
    'sneezing': "Avoid allergens, use antihistamines if needed, and stay warm.",
    'abdominal_pain': "Eat easily digestible food, avoid fried/spicy items, and rest.",
    'chills': "Dress warmly, drink warm fluids, and monitor temperature.",
}

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    input_symptoms = [s.strip().lower().replace(" ", "_") for s in data.get("symptoms", [])]

    # Direct prediction for unique symptom
    for symptom in input_symptoms:
        if symptom in unique_symptom_disease_map:
            top_disease = unique_symptom_disease_map[symptom]
            
            indicators = [{
                "symptom": sym,
                "present": sym in input_symptoms
            } for sym in disease_special_symptoms.get(top_disease, [])]

            tips = []
            for sym in input_symptoms:
                if sym in symptom_advice:
                    tips.append({
                        "symptom": sym,
                        "tip": symptom_advice[sym]
                    })

            return jsonify({
                "predictions": [{"disease": top_disease}],
                "key_indicators": indicators,
                "tips": tips
            })

    # No unique symptom found, use model prediction
    user_vector = [1 if symptom in input_symptoms else 0 for symptom in symptom_list]
    user_df = pd.DataFrame([user_vector], columns=symptom_list)

    probas = model.predict_proba(user_df)[0]
    top_indices = np.argsort(probas)[::-1][:3]

    predictions = []
    for idx in top_indices:
        disease = le.inverse_transform([idx])[0]
        probability = float(probas[idx])
        predictions.append({
            "disease": disease,
            "probability": round(probability, 2)
        })

    top_disease = predictions[0]["disease"]

    indicators = [{
        "symptom": sym,
        "present": sym in input_symptoms
    } for sym in disease_special_symptoms.get(top_disease, [])]

    tips = []
    for sym in input_symptoms:
        if sym in symptom_advice:
            tips.append({
                "symptom": sym,
                "tip": symptom_advice[sym]
            })

    return jsonify({
        "predictions": predictions,
        "key_indicators": indicators,
        "tips": tips
    })

if __name__ == '__main__':
    app.run(debug=True)

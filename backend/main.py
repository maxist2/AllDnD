from flask import Flask, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

DATA_FILE = os.path.join(os.path.dirname(__file__), './database/pj.json')

# --- Ruta raíz ---
@app.route('/')
def hello_world():
    return 'Servidor Flask funcionando correctamente'

# --- Obtener todos los personajes ---
@app.route('/api/user', methods=['GET'])
def get_all_users():
    if not os.path.exists(DATA_FILE):
        return jsonify({"error": "Archivo de datos no encontrado"}), 404

    with open(DATA_FILE, 'r', encoding='utf-8') as f:
        try:
            users = json.load(f)
        except json.JSONDecodeError:
            return jsonify({"error": "Error al leer el archivo JSON"}), 500

    return jsonify(users)

# --- Obtener un personaje por clave (ej: pj1) ---
@app.route('/api/user/<string:pj_id>', methods=['GET'])
def get_user(pj_id):
    if not os.path.exists(DATA_FILE):
        return jsonify({"error": "Archivo de datos no encontrado"}), 404

    with open(DATA_FILE, 'r', encoding='utf-8') as f:
        users = json.load(f)

    if pj_id not in users:
        return jsonify({"error": f"Personaje '{pj_id}' no encontrado"}), 404

    return jsonify(users[pj_id])

@app.route('/api/user/<string:pj_id>/<string:category>', methods=['GET'])
def get_user_category(pj_id, category):
    if not os.path.exists(DATA_FILE):
        return jsonify({"error": "Archivo de datos no encontrado"}), 404

    with open(DATA_FILE, 'r', encoding='utf-8') as f:
        users = json.load(f)

    if pj_id not in users:
        return jsonify({"error": f"Personaje '{pj_id}' no encontrado"}), 404

    if category not in users[pj_id]:
        return jsonify({"error": f"Categoría '{category}' no encontrada para el personaje '{pj_id}'"}), 404

    return jsonify(users[pj_id][category])

















# --- Iniciar servidor ---
if __name__ == "__main__":
    app.run(debug=True)


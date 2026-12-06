from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return "Welcome to the Flask Server!"

@app.route('/data', methods=['POST'])
def receive_data():
    content = request.json
    return jsonify({"received": content}), 200

if __name__ == '__main__':
    app.run(debug=True)
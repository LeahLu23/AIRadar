from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/api/test', methods=['POST'])
def test():
    return jsonify({'message': 'Test successful'})

if __name__ == '__main__':
    app.run(debug=True, port=5003)
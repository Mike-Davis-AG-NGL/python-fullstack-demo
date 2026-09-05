from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(
    app,
    resources={r"/*":{"origins":"http://localhost:5173"}}
)

@app.route("/")
def home():
    return { "message": "Server started database running" }

@app.route("/user")
def user():
    return { 
        "name": "Mike Davis A",
        "email": "mikedavis@azentraglobal.com"
        }

if __name__ == "__main__":
    app.run(debug = True)
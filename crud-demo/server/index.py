from flask import Flask
from flask_cors import CORS
from config.database import db
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)

CORS(
    app,
    resources={r"/api/*":{"origins": os.getenv("UI")}}
)

app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE")

db.init_app(app)

from models.model import Data

with app.app_context():
    db.create_all()

from routes.data import text

app.register_blueprint(text, url_prefix = "/api")

@app.route("/")
def home():
    return {"message": "server started and database is running"}

if __name__ == "__main__":
    app.run(debug = True)
from flask import Flask
from config.database import db
from flask_cors import CORS

# import or define flask
app = Flask(__name__)

CORS(
    app,
    resources={r"/api/*":{"origins": "http://localhost:5173"}}
)

# endpoint or url configuration
app.config["SQLALCHEMY_DATABASE_URI"] = "mysql+pymysql://root:@localhost/demo"

db.init_app(app)

# importing schema, defining data in table and creating table
from models.data import User

with app.app_context():
    db.create_all()

# for routing 
from routes.auth import auth

app.register_blueprint(auth, url_prefix = "/api/auth")

@app.route("/")
def home():
    return {"message": "server running"}

if __name__ == "__main__":
    app.run(debug = True)
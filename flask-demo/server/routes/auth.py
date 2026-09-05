from flask import Blueprint, request
import bcrypt

from config.database import db
from models.data import User

auth = Blueprint("auth",__name__)

@auth.post("/register")
def register():
    data = request.get_json()

    firstName = data.get("first_name")
    lastName = data.get("last_name")
    email = data.get("email")
    password = data.get("password")

    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    user = User(
        first_name = firstName,
        last_name = lastName,
        email = email,
        password = hashed_password
    )

    db.session.add(user)
    db.session.commit()

    return {
        "success": True,
        "message": "Register Route",
    }, 200

@auth.post("/login")
def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email = email).first()

    if not user:
        return {
            "success": False,
            "message": "Email not found"
        }, 404
    
    is_match = bcrypt.checkpw(
        password.encode("utf-8"),
        user.password.encode("utf-8")
    )

    if not is_match:
        return {
            "success": False,
            "message": "Invalid Password"
        }, 401

    return {
        "success": True,
        "message": "Login Successful",
        "user": {
            "id": user.id,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "email": user.email
        }
    }, 200  
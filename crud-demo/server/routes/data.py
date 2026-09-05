from flask import Blueprint, request
from config.database import db
from models.model import Data

text = Blueprint("text",__name__)

@text.post("/create")
def data():
    req = request.get_json()

    datas = Data(
        text = req.get("text")
    )

    db.session.add(datas)
    db.session.commit()

    return {
        "status": True,
        "message": "Text saved to database successfully"
    }, 200

@text.get("/get")
def get_data():
    res = Data.query.all()

    if not res: 
        return {
            "status": False,
            "message": "No data found"
        }, 404

    return {
        "status": True,
        "data": [
            {
                "id": data.id,
                "text": data.text
            }
            for data in res
        ]
    }, 200

@text.get("/get/<int:id>")
def get_data_with_id(id):
    res = Data.query.get(id)

    if not res: 
        return {
            "status": False,
            "message": "No data found"
        }, 404

    return {
        "status": True,
        "data": {
                "id": res.id,
                "text": res.text
            }
    }, 200

@text.put("/edit/<int:id>")
def edit_data(id):
    req = request.get_json()

    data = Data.query.get(id)

    if not data:
        return {
            "status": False,
            "message": "Data not found"
        }, 404
    
    data.text = req.get("text", data.text)
    db.session.commit()

    return {
        "status": True,
        "message": "Data editted successfully"
    }, 200

@text.delete("/delete/<int:id>")
def delete_data(id):
    data = Data.query.get(id)

    if not data:
        return {
            "status": False,
            "message": "Data not found"
        }, 404
    
    db.session.delete(data)
    db.session.commit()

    return {
        "status": True,
        "message": "Text deleted successfully"
    }, 200
from config.database import db

class Data(db.Model):
    __tablename__ = "data"

    id = db.Column(
        db.Integer,
        primary_key = True
    )

    text = db.Column(
        db.String(255),
        nullable = False
    )
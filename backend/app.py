# app.py
from flask import Flask, send_from_directory
from flask_cors import CORS
from pymongo import MongoClient
import os

from routes.blog_routes import blog_routes
from routes.image_routes import image_routes

app = Flask(__name__)
CORS(app)

# --------------- MongoDB Connection ---------------
client = MongoClient("mongodb://localhost:27017/")
db = client["educative_clone"]
app.config["BLOGS_COLLECTION"] = db["blogs"]

# --------------- Upload Folder --------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

# --------------- Register Routes ------------------
app.register_blueprint(blog_routes)
app.register_blueprint(image_routes)

# Serve uploaded files
@app.route("/uploads/<filename>")
def serve_uploaded_file(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

if __name__ == "__main__":
    app.run(debug=True)

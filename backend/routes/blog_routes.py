# routes/blog_routes.py
from flask import Blueprint, request, jsonify, current_app
from bson import ObjectId
from models.blog import Blog
import json, os, re
from datetime import datetime

blog_routes = Blueprint("blog_routes", __name__)

def get_collection():
    return current_app.config["BLOGS_COLLECTION"]

# ------------------ ADD BLOG ------------------
@blog_routes.route("/blogs", methods=["POST"])
def add_blog():
    try:
        title = request.form.get("title")
        author = request.form.get("author")
        category = request.form.get("category")
        content = request.form.get("content")

        tags = json.loads(request.form.get("tags", "[]"))
        links = json.loads(request.form.get("links", "[]"))

        image_file = request.files.get("image")
        image_filename = None
        if image_file:
            image_filename = image_file.filename
            image_path = os.path.join(current_app.config["UPLOAD_FOLDER"], image_filename)
            image_file.save(image_path)

        blog = Blog(
            title=title,
            author=author,
            category=category,
            content=content,
            tags=tags,
            links=links,
            image_url=image_filename
        )

        collection = get_collection()
        result = collection.insert_one(blog.to_dict())

        return jsonify({
            "message": "Blog added successfully!",
            "blog_id": str(result.inserted_id)
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------ GET ALL BLOGS (Pagination + Sorting) ------------------
@blog_routes.route("/blogs", methods=["GET"])
def get_blogs():
    try:
        collection = get_collection()

        # Pagination params
        page = int(request.args.get("page", 1))
        limit = int(request.args.get("limit", 5))
        if page < 1: page = 1
        if limit < 1: limit = 5
        skip = (page - 1) * limit

        # Sorting param
        sort_param = request.args.get("sort", "latest").lower()
        sort_field, sort_order = "created_at", -1  # default: newest first

        if sort_param == "oldest":
            sort_field, sort_order = "created_at", 1
        elif sort_param == "popular":
            sort_field, sort_order = "likes", -1
        elif sort_param == "viewed":
            sort_field, sort_order = "views", -1

        cursor = (
            collection.find()
            .sort(sort_field, sort_order)
            .skip(skip)
            .limit(limit)
        )

        blogs = []
        for blog in cursor:
            blog["_id"] = str(blog["_id"])
            blogs.append(blog)

        total = collection.count_documents({})
        total_pages = (total + limit - 1) // limit

        return jsonify({
            "page": page,
            "limit": limit,
            "total": total,
            "total_pages": total_pages,
            "sort_by": sort_param,
            "blogs": blogs
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ✅ GET SINGLE BLOG
@blog_routes.route("/blogs/<blog_id>", methods=["GET"])
def get_blog(blog_id):
    try:
        collection = current_app.config["BLOGS_COLLECTION"]
        blog = collection.find_one({"_id": ObjectId(blog_id)})

        if not blog:
            return jsonify({"error": "Blog not found"}), 404

        blog["_id"] = str(blog["_id"])  # Convert ObjectId to string for JSON serialization
        return jsonify(blog), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------ SEARCH BLOGS (Pagination + Sorting) ------------------
@blog_routes.route("/search", methods=["GET"])
def search_blogs():
    try:
        collection = get_collection()

        title_query = request.args.get("title", "").strip()
        tag_query = request.args.get("tag", "").strip()
        page = int(request.args.get("page", 1))
        limit = int(request.args.get("limit", 5))
        sort_param = request.args.get("sort", "latest").lower()

        query = {}
        if title_query:
            # Search in title, content, and tags
            query["$or"] = [
                {"title": {"$regex": re.escape(title_query), "$options": "i"}},
                {"content": {"$regex": re.escape(title_query), "$options": "i"}},
                {"tags": {"$regex": re.escape(title_query), "$options": "i"}}
            ]
        if tag_query:
            # Case-insensitive tag matching
            query["tags"] = {"$regex": f"^{re.escape(tag_query)}$", "$options": "i"}

        # Sorting rules
        sort_field, sort_order = "created_at", -1
        if sort_param == "oldest":
            sort_field, sort_order = "created_at", 1
        elif sort_param == "popular":
            sort_field, sort_order = "likes", -1
        elif sort_param == "viewed":
            sort_field, sort_order = "views", -1

        skip = (page - 1) * limit

        cursor = (
            collection.find(query)
            .sort(sort_field, sort_order)
            .skip(skip)
            .limit(limit)
        )

        blogs = []
        for blog in cursor:
            blog["_id"] = str(blog["_id"])
            blogs.append(blog)

        total = collection.count_documents(query)
        total_pages = (total + limit - 1) // limit

        return jsonify({
            "page": page,
            "limit": limit,
            "total": total,
            "total_pages": total_pages,
            "sort_by": sort_param,
            "blogs": blogs
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------ UPDATE BLOG ------------------
@blog_routes.route("/blogs/<blog_id>", methods=["PUT"])
def update_blog(blog_id):
    try:
        collection = get_collection()
        blog = collection.find_one({"_id": ObjectId(blog_id)})
        if not blog:
            return jsonify({"error": "Blog not found"}), 404

        title = request.form.get("title", blog["title"])
        author = request.form.get("author", blog["author"])
        category = request.form.get("category", blog.get("category"))
        content = request.form.get("content", blog.get("content"))
        tags = json.loads(request.form.get("tags", json.dumps(blog.get("tags", []))))
        links = json.loads(request.form.get("links", json.dumps(blog.get("links", []))))

        image_file = request.files.get("image")
        image_filename = blog.get("image_url")

        if image_file:
            if image_filename:
                old_path = os.path.join(current_app.config["UPLOAD_FOLDER"], image_filename)
                if os.path.exists(old_path):
                    os.remove(old_path)
            image_filename = image_file.filename
            image_path = os.path.join(current_app.config["UPLOAD_FOLDER"], image_filename)
            image_file.save(image_path)

        updated_data = {
            "title": title,
            "author": author,
            "category": category,
            "content": content,
            "tags": tags,
            "links": links,
            "image_url": image_filename
        }

        collection.update_one({"_id": ObjectId(blog_id)}, {"$set": updated_data})
        return jsonify({"message": "Blog updated successfully!"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------ DELETE BLOG ------------------
@blog_routes.route("/blogs/<blog_id>", methods=["DELETE"])
def delete_blog(blog_id):
    try:
        collection = get_collection()
        blog = collection.find_one({"_id": ObjectId(blog_id)})
        if not blog:
            return jsonify({"error": "Blog not found"}), 404

        image_filename = blog.get("image_url")
        if image_filename:
            image_path = os.path.join(current_app.config["UPLOAD_FOLDER"], image_filename)
            if os.path.exists(image_path):
                os.remove(image_path)

        collection.delete_one({"_id": ObjectId(blog_id)})
        return jsonify({"message": "Blog deleted successfully!"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------ LIKE BLOG ------------------
@blog_routes.route("/blogs/<blog_id>/like", methods=["PATCH"])
def like_blog(blog_id):
    try:
        collection = get_collection()
        result = collection.update_one(
            {"_id": ObjectId(blog_id)},
            {"$inc": {"likes": 1}}
        )
        if result.matched_count == 0:
            return jsonify({"error": "Blog not found"}), 404
        
        # Get the updated blog to return the new likes count
        updated_blog = collection.find_one({"_id": ObjectId(blog_id)})
        return jsonify({
            "message": "Like added!",
            "likes": updated_blog.get("likes", 0)
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------ VIEW BLOG ------------------
@blog_routes.route("/blogs/<blog_id>/view", methods=["PATCH"])
def view_blog(blog_id):
    try:
        collection = get_collection()
        result = collection.update_one(
            {"_id": ObjectId(blog_id)},
            {"$inc": {"views": 1}}
        )
        if result.matched_count == 0:
            return jsonify({"error": "Blog not found"}), 404
        return jsonify({"message": "View count updated!"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------ ADD COMMENT ------------------
@blog_routes.route("/blogs/<blog_id>/comment", methods=["POST"])
def add_comment(blog_id):
    try:
        data = request.get_json()
        username = data.get("username")
        comment_text = data.get("comment")

        if not username or not comment_text:
            return jsonify({"error": "Username and comment are required"}), 400

        comment = {
            "username": username,
            "comment": comment_text,
            "timestamp": datetime.utcnow()
        }

        collection = get_collection()
        result = collection.update_one(
            {"_id": ObjectId(blog_id)},
            {"$push": {"comments": comment}}
        )

        if result.matched_count == 0:
            return jsonify({"error": "Blog not found"}), 404

        return jsonify({"message": "Comment added successfully!"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    

# ------------------ PREDEFINED TAGS ------------------
@blog_routes.route("/tags", methods=["GET"])
def get_predefined_tags():
    """
    Return a predefined list of tags available for blog creation.
    """
    predefined_tags = ["AI", "Machine Learning", "Deep Learning", "Data Science","Python",
        "Web Development", "Cloud Computing", "Cybersecurity", "Blockchain", "Internet of Things",
        "Mobile Development", "Frontend", "Backend", "DevOps", "Technology", "Startup","Productivity",
        "Innovation", "Education", "Programming"]

    return jsonify({"tags": predefined_tags}), 200


# ------------------ RELATED BLOGS ------------------
@blog_routes.route("/blogs/<blog_id>/related", methods=["GET"])
def get_related_blogs(blog_id):
    """
    Find related blogs based on shared tags with the given blog.
    Excludes the current blog from results.
    """
    try:
        collection = get_collection()

        # Fetch the main blog first
        main_blog = collection.find_one({"_id": ObjectId(blog_id)})
        if not main_blog:
            return jsonify({"error": "Blog not found"}), 404

        tags = main_blog.get("tags", [])
        if not tags:
            return jsonify({"related_blogs": []}), 200  # no tags → no related blogs

        # Find blogs that share at least one tag (excluding the main blog)
        related_cursor = collection.find({
            "_id": {"$ne": ObjectId(blog_id)},  # exclude itself
            "tags": {"$in": tags}
        }).limit(5)  # limit to top 5 related

        related_blogs = []
        for blog in related_cursor:
            blog["_id"] = str(blog["_id"])
            related_blogs.append({
                "_id": blog["_id"],
                "title": blog.get("title"),
                "author": blog.get("author"),
                "tags": blog.get("tags"),
                "image_url": blog.get("image_url"),
                "likes": blog.get("likes", 0),
                "views": blog.get("views", 0),
                "created_at": blog.get("created_at")
            })

        return jsonify({"related_blogs": related_blogs}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
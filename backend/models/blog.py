# models/blog.py
from datetime import datetime

class Blog:
    def __init__(self, title, author, category, content, tags=None, links=None, image_url=None):
        self.title = title
        self.author = author
        self.category = category
        self.content = content
        self.tags = tags if tags else []
        self.links = links if links else []
        self.image_url = image_url
        self.likes = 0
        self.views = 0
        self.comments = []
        self.created_at = datetime.utcnow()
        self.updated_at = datetime.utcnow()

    def to_dict(self):
        return {
            "title": self.title,
            "author": self.author,
            "category": self.category,
            "content": self.content,
            "tags": self.tags,
            "links": self.links,
            "image_url": self.image_url,
            "likes": self.likes,
            "views": self.views,
            "comments": self.comments,
            "created_at": self.created_at,
            "updated_at": self.updated_at
        }

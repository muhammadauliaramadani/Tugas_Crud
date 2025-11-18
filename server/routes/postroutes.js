const express = require("express");
const route = express.Router();
const { Post, User } = require("../models");

route.get("/", async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: [
        {
          model: User,
          as: "user",
        },
      ],
    });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Gagal memuat posts" });
  }
});

route.get("/:id", async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: "user",
        },
      ],
    });
    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ error: "Post not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal memuat post" });
  }
});

route.post("/", async (req, res) => {
  try {
    const { title, content, userId } = req.body;
    const newPost = await Post.create({ title, content, userId });
    res.json(newPost);
  } catch (err) {
    res.status(500).json({ error: "Gagal membuat post" });
  }
});

route.put("/:id", async (req, res) => {
  try {
    const [updatePost] = await Post.update(req.body, {
      where: { id: req.params.id },
    });
    if (updatePost) {
      const uPost = await Post.findByPk(req.params.id);
      res.json(uPost);
    } else {
      res.status(404).json({ error: "Post not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal memperbarui post" });
  }
});

route.delete("/:id", async (req, res) => {
  try {
    const deletePost = await Post.destroy({
      where: { id: req.params.id },
    });
    if (deletePost) {
      res.json({ message: "Post deleted successfully" });
    } else {
      res.status(404).json({ error: "Post not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal menghapus post" });
  }
});

module.exports = route;

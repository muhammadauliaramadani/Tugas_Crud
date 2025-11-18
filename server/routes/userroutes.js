const express = require("express");
const route = express.Router();
const { User, Post } = require("../models");

route.get("/", async (req, res) => {
  try {
    const users = await User.findAll({
      include: [
        {
          model: Post,
          as: "posts",
        },
      ],
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Gagal memuat users" });
  }
});

route.get("/:id", async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [
        {
          model: Post,
          as: "posts",
        },
      ],
    });
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal memuat user" });
  }
});

route.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;
    const newUser = await User.create({ name, email });
    res.json(newUser);
  } catch (err) {
    res.status(500).json({ error: "Gagal membuat user" });
  }
});

route.put("/:id", async (req, res) => {
  try {
    const [updateUser] = await User.update(req.body, {
      where: { id: req.params.id },
    });
    if (updateUser) {
      const uUser = await User.findByPk(req.params.id);
      res.json(uUser);
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal memperbarui user" });
  }
});

route.delete("/:id", async (req, res) => {
  try {
    const deleteUser = await User.destroy({
      where: { id: req.params.id },
    });
    if (deleteUser) {
      res.json({ message: "User deleted successfully" });
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal menghapus user" });
  }
});

module.exports = route;

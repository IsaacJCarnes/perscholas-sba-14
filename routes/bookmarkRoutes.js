import express from "express";
import Bookmark from "../models/Bookmark.js";
import { authMiddleware } from "../utils/auth.js";

const ownsBookmark = async (req, res, next) => {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) {
      return res
        .status(404)
        .json({ message: "Unable to find bookmarked item." });
    } else if (bookmark.user != req.user._id) {
      return res
        .status(403)
        .json({ message: "Unable to update this bookmarked item." });
    }
    next()
}

const router = express.Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user._id });
    res.status(200).json(bookmarks);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/:id", ownsBookmark, async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    res.status(201).json(bookmark);
  } catch (err) {
    console.error(err);
  }
});

router.post("/", async (req, res) => {
  try {
    const bookmark = await Bookmark.create({
      ...req.body,
      user: req.user._id,
    });
    res.status(201).json(bookmark);
  } catch (err) {
    res.status(400).json(err);
  }
});

router.put("/:id", ownsBookmark, async (req, res) => {
  try {
    const bookmark = await Bookmark.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
      },
    );

    res.json(bookmark);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/:id", ownsBookmark, async (req, res) => {
  try {
    const bookmark = await Bookmark.findByIdAndDelete(req.params.id);
    res.json({ message: "Bookmark deleted!" });
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;

import { Request, Response } from "express";
import Comment from "../models/Comment";

export const addComment = async (req: any, res: Response) => {
  const comment = await Comment.create({
    text: req.body.text,
    postId: req.body.postId,
    userId: req.user.userId,
  });

  res.json(comment);
};

export const getComments = async (req: Request, res: Response) => {
  const comments = await Comment.find({ postId: req.params.postId });
  res.json(comments);
};

export const updateComment = async (req: any, res: Response) => {
  const comment = await Comment.findById(req.params.id);

  if (!comment) {
    return res.status(404).json({ msg: "Comment not found" });
  }

  if (String(comment.userId) !== req.user.userId) {
    return res.status(403).json({ msg: "Not allowed" });
  }

  comment.text = req.body.text || comment.text;

  await comment.save();

  res.json(comment);
};

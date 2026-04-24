import { Request, Response } from "express";
import Post from "../models/Post";

export const createPost = async (req: any, res: Response) => {
  const post = await Post.create({
    title: req.body.title,
    content: req.body.content,
    userId: req.user.userId,
  });

  res.json(post);
};

export const getPosts = async (req: Request, res: Response) => {
  const posts = await Post.find().populate("userId");
  res.json(posts);
};

export const updatePost = async (req: any, res: Response) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ msg: "Post not found" });
  }

  // Only owner can update
  if (String(post.userId) !== req.user.id) {
    return res.status(403).json({ msg: "Not allowed" });
  }

  post.title = req.body.title || post.title;
  post.content = req.body.content || post.content;

  await post.save();

  res.json(post);
};

export const deletePost = async (req: any, res: Response) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ msg: "Post not found" });

  if (String(post.userId) !== req.user.id) {
    return res.status(403).json({ msg: "Not allowed" });
  }

  await post.deleteOne();
  res.json({ msg: "Post deleted" });
};

export const likePost = async (req: any, res: Response) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ msg: "Post not found" });

  const userId = req.user.id;

  if (post.likes.includes(userId)) {
    post.likes = post.likes.filter((id) => id.toString() !== userId);
  } else {
    post.likes.push(userId);
  }

  await post.save();
  res.json(post);
};

export const adminDeletePost = async (req: any, res: Response) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ msg: "Post not found" });

  await post.deleteOne();
  res.json({ msg: "Admin deleted post" });
};

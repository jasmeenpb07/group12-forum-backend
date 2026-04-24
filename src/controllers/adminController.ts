import { Request, Response } from "express";
import User from "../models/User";
import Post from "../models/Post";
import Comment from "../models/Comment";

export const getAnalytics = async (req: Request, res: Response) => {
  const totalUsers = await User.countDocuments();
  const totalPosts = await Post.countDocuments();
  const totalComments = await Comment.countDocuments();

  // Most active user (by posts)
  const activeUser = await Post.aggregate([
    { $group: { _id: "$userId", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 1 },
  ]);

  res.json({
    totalUsers,
    totalPosts,
    totalComments,
    mostActiveUser: activeUser,
  });
};

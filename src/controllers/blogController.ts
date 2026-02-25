import { Request, Response } from 'express';

export const getAllBlogs = async (req: Request, res: Response) => {
  // Placeholder for fetching blogs from DB
  res.json({ message: 'List of blogs will appear here.' });
};

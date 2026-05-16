import { Request, Response } from 'express';
import pool from '../database/connection';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getAllArticles = async (req: Request, res: Response): Promise<void> => {
  try {
    const [rows]: any = await pool.query(
      `SELECT a.id, a.title, a.content, a.banner, a.created_at, a.updated_at,
       u.id as author_id, u.name as author_name
       FROM articles a JOIN users u ON a.user_id = u.id
       ORDER BY a.created_at DESC`
    );
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Erro ao buscar artigos' });
  }
};

export const getArticleById = async (req: Request, res: Response): Promise<void> => {
  try {
    const [rows]: any = await pool.query(
      `SELECT a.id, a.title, a.content, a.banner, a.created_at, a.updated_at,
       u.id as author_id, u.name as author_name
       FROM articles a JOIN users u ON a.user_id = u.id
       WHERE a.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) {
      res.status(404).json({ message: 'Artigo não encontrado' });
      return;
    }
    res.json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Erro ao buscar artigo' });
  }
};

export const createArticle = async (req: AuthRequest, res: Response): Promise<void> => {
  const { title, content, banner } = req.body;
  try {
    const [result]: any = await pool.query(
      'INSERT INTO articles (title, content, banner, user_id) VALUES (?, ?, ?, ?)',
      [title, content, banner, req.userId]
    );
    res.status(201).json({ message: 'Artigo criado com sucesso', id: result.insertId });
  } catch {
    res.status(500).json({ message: 'Erro ao criar artigo' });
  }
};

export const updateArticle = async (req: AuthRequest, res: Response): Promise<void> => {
  const { title, content, banner } = req.body;
  try {
    const [rows]: any = await pool.query('SELECT * FROM articles WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      res.status(404).json({ message: 'Artigo não encontrado' });
      return;
    }
    if (rows[0].user_id !== req.userId) {
      res.status(403).json({ message: 'Sem permissão para editar este artigo' });
      return;
    }
    await pool.query(
      'UPDATE articles SET title = ?, content = ?, banner = ?, updated_at = NOW() WHERE id = ?',
      [title, content, banner, req.params.id]
    );
    res.json({ message: 'Artigo atualizado com sucesso' });
  } catch {
    res.status(500).json({ message: 'Erro ao atualizar artigo' });
  }
};

export const deleteArticle = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [rows]: any = await pool.query('SELECT * FROM articles WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      res.status(404).json({ message: 'Artigo não encontrado' });
      return;
    }
    if (rows[0].user_id !== req.userId) {
      res.status(403).json({ message: 'Sem permissão para deletar este artigo' });
      return;
    }
    await pool.query('DELETE FROM articles WHERE id = ?', [req.params.id]);
    res.json({ message: 'Artigo deletado com sucesso' });
  } catch {
    res.status(500).json({ message: 'Erro ao deletar artigo' });
  }
};
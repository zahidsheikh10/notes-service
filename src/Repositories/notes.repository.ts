import { Note } from '../types/note.types';
import { primaryDB as pool } from '../db';

export class NotesRepository {
	async getNotes(): Promise<Note[]> {
		const result = await pool.query('SELECT * FROM notes ORDER BY id DESC');
		return result.rows;
	}

	async createNote(note: Note): Promise<Note> {
		const { title, content } = note;
		const result = await pool.query(
			'INSERT INTO notes (title, content) VALUES ($1, $2) RETURNING *',
			[title, content]
		);
		return result.rows[0];
	}

	async getNoteById(id: number): Promise<Note> {
		const result = await pool.query('SELECT * FROM notes WHERE id = $1', [
			id,
		]);
		return result.rows[0];
	}
}

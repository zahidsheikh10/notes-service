import { NotesService } from '../services/notes.service';
import { Request, Response } from 'express';

const service = new NotesService();

export class NotesController {
	async getAllNotes(req: Request, res: Response) {
		const notes = await service.getAllNotes();
		res.json(notes);
	}

	async createNote(req: Request, res: Response) {
		const { title, content } = req.body;
		const note = await service.createNote({ title, content });
		res.json(note);
	}

	async getNoteById(req: Request, res: Response) {
		const { id } = req.params;
		const note = await service.getNoteById(Number(id));
		res.json(note);
	}
}

export const notesController = new NotesController();

import { NotesRepository } from '../Repositories/notes.repository';
import { Note } from '../types/note.types';
import { redisClient } from '../cache';

export class NotesService {
	private readonly notesRepository: NotesRepository = new NotesRepository();

	private getALLNotesCacheKey(): string {
		return `notes:all`;
	}

	private getNoteByIdCacheKey(id: number) {
		return `notes:id:${id}`;
	}

	async getAllNotes() {
		const CACHE_KEY = this.getALLNotesCacheKey();

		console.log('[NotesService] Checking cache...');
		const cachedNotes = await redisClient.get(CACHE_KEY);
		if (cachedNotes) {
			console.log('[NotesService] Cache HIT');
			return JSON.parse(cachedNotes);
		}
		console.log('[NotesService] Cache MISS');
		const notes = await this.notesRepository.getNotes();
		await redisClient.set(CACHE_KEY, JSON.stringify(notes), { EX: 300 });
		return notes;
	}

	async createNote(note: Note) {
		if (!note.title || note.title.trim() === '') {
			throw new Error('Title is required');
		}
		if (!note.content || note.content.trim() === '') {
			throw new Error('Content is required');
		}
		console.log('[NotesService] Invalidating cache');
		await redisClient.del(this.getALLNotesCacheKey());
		return this.notesRepository.createNote(note);
	}

	async getNoteById(id: number) {
		const CACHE_KEY = this.getNoteByIdCacheKey(id);
		const cachedNote = await redisClient.get(CACHE_KEY);
		if (cachedNote) {
			console.log('[NotesService] Cache HIT');
			return JSON.parse(cachedNote);
		}
		console.log('[NotesService] Cache MISS');
		const note = await this.notesRepository.getNoteById(id);
		await redisClient.set(CACHE_KEY, JSON.stringify(note), { EX: 300 });
		return note;
	}
}

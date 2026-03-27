import { Router } from 'express';
import { notesController } from '../controllers/notes.controller';


const router = Router();

router.get('/', notesController.getAllNotes);
router.post('/', notesController.createNote);
router.get('/:id', notesController.getNoteById);

export default router;
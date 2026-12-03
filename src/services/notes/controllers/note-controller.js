import { nanoid } from 'nanoid';
import NoteRepositories from '../repositories/note-repositories.js';
import InvariantError from '../../../exceptions/invariant-error.js';
import response from '../../../utils/response.js';
import NotFoundError from '../../../exceptions/not-found-error.js';

export const createNote = async (req, res, next) => {
  const { title, tags, body } = req.validated;

  const note = await NoteRepositories.createNote({
    title,
    tags,
    body
  });

  if (!note) {
    return next(new InvariantError('Catatan gagal ditambahkan'));
  }

  return response(res, 201, 'Catatan berhasil ditambahkan', note);
};

export const getNotes = (req, res) => {
  const notes = NoteRepositories.getNotes();

  return response(res, 200, 'Catatan berhasil ditemukan', notes);
};

export const getNoteById = (req, res, next) => {
  const { id } = req.params;
  const note = NoteRepositories.getNoteId(id);

  if (!note) {
    return next(new NotFoundError('Catatan tidak ditemukan'));
  }

  return response(res, 200, 'Catatan berhasil ditemukan', note);
};

export const editNoteById = (req, res, next) => {
  const { id } = req.params;
  const {
    title,
    body,
    tags,
  } = req.validated;

  const note = NoteRepositories.editNoteById({
    id,
    title,
    body,
    tags,
  });

  if (!note) {
    return next(new NotFoundError('Catatan tidak ditemukan'));
  }

  return response(res, 200, 'Catatan berhasil diperbarui', note);
};

export const deleteNoteById = (req, res, next) => {
  const { id } = req.params;
  const note = NoteRepositories.deleteNote(id);

  if (!note) {
    return next(new NotFoundError('Catatan tidak ditemukan'));
  }

  return response(res, 200, 'Catatan berhasil dihapus');
};

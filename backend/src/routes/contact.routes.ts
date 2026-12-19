import { Router } from 'express';
import {
  createContact,
  deleteContact,
  getContactById,
  listContacts,
  updateContact,
} from '../controllers/contact.controller.js';

const router = Router();

router.get('/', listContacts);
router.get('/:id', getContactById);
router.post('/', createContact);
router.put('/:id', updateContact);
router.delete('/:id', deleteContact);

export default router;

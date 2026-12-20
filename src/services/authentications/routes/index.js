import { Router } from 'express';
import { login, refreshToken, logout } from '../controllers/authentications-controller.js';
import validate from '../../../middlewares/validate.js';
import {
  postAuthenticationPayloadSchema,
  putAuthenticationPayloadSchema,
  deleteAuthenticationPayloadSchema,
} from '../validator/schema.js';

const router = Router();

router.post('/auth', validate(postAuthenticationPayloadSchema), login);
router.put('/auth', validate(putAuthenticationPayloadSchema), refreshToken);
router.delete('/auth', validate(deleteAuthenticationPayloadSchema), logout);

export default router;

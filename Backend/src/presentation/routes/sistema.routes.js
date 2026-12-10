import { Router } from 'express';

export const crearSistemaRoutes = (controller) => {
  const router = Router();

  // Público, sin autenticación: solo informa estado y versión, ningún dato de usuarios
  router.get('/', controller.estado);

  return router;
};
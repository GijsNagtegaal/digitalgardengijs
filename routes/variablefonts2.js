import { Router } from 'express';

const router = Router();

router.get('/variable-fonts2', (req, res) => {
  res.render('variable-fonts2.liquid');
});

export default router;

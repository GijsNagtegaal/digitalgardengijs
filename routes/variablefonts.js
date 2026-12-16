import { Router } from 'express';

const router = Router();

router.get('/variable-fonts', (req, res) => {
  res.render('variable-fonts.liquid');
});

export default router;

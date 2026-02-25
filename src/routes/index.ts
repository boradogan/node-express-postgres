import { Router } from "express";
import ApiRouter from './api/index'

const router: Router = Router();

// Routes
router.use('/api', ApiRouter)

//

export default router;
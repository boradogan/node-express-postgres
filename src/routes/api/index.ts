import { Router } from "express";


const router: Router = Router();


// Routes
router.get('/', (req, res) => {
    res.json({
        message: 'This is the API route.'
    })
})

//

export default router

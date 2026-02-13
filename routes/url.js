import express from 'express'
const router = express.Router()
import {handleGenerateNewShortUrl,handleGetAnalytic} from '../controllers/url.js'

router.post('/',handleGenerateNewShortUrl)
router.get('/analytics/:shortId',handleGetAnalytic)

export default router
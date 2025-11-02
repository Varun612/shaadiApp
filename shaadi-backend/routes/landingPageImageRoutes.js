const express = require('express')
const router = express.Router()
// let baseUrl = 

// landing page image route
router.get('/auth-background', (req,res) => {
	// console.log('GET /api/auth-background hit');
	const imageUrl = 'http://localhost:5000/shared/couple_shaadi.jpg'
	res.json({ imageUrl })
})

module.exports = router
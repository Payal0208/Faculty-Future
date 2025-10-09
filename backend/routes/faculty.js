// // backend/routes/faculty.js
// const express = require('express');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// const router = express.Router();
// const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// // Middleware to authenticate user using JWT
// const authenticateJWT = (req, res, next) => {
//     const authHeader = req.headers.authorization;
    
//     if (authHeader) {
//         const token = authHeader.split(' ')[1];
        
//         jwt.verify(token, JWT_SECRET, (err, user) => {
//             if (err) {
//                 return res.sendStatus(403);
//             }
            
//             req.user = user;
//             next();
//         });
//     } else {
//         res.sendStatus(401);
//     }
// };

// // GET /faculty/faculties - Get all faculties for the authenticated user
// router.get('/faculties', authenticateJWT, async (req, res) => {
//     try {
//         const userId = req.user.userId;
//         const user = await User.findById(userId);
        
//         if (!user) {
//             return res.status(404).json({ error: 'User not found' });
//         }
        
//         // Update retirement status
//         const currentDate = new Date();
//         const updatedFaculty = user.faculty.map(faculty => {
//             const retDate = new Date(faculty.retDate);
//             return {
//                 ...faculty.toObject(),
//                 retired: retDate < currentDate
//             };
//         });
        
//         // Save updated faculty with retirement status
//         user.faculty = updatedFaculty;
//         await user.save();
        
//         // Return only non-retired faculty
//         const nonRetiredFaculty = updatedFaculty.filter(faculty => !faculty.retired);
//         res.json(nonRetiredFaculty);
//     } catch (error) {
//         console.error('Error fetching faculties:', error);
//         res.status(500).json({ error: 'Server error' });
//     }
// });

// // GET /faculty/vacancy - Get all vacancies
// router.get('/vacancy', authenticateJWT, async (req, res) => {
//     try {
//         const userId = req.user.userId;
//         const user = await User.findById(userId);
        
//         if (!user) {
//             return res.status(404).json({ error: 'User not found' });
//         }
        
//         res.json(user.apply);
//     } catch (error) {
//         console.error('Error fetching vacancies:', error);
//         res.status(500).json({ error: 'Server error' });
//     }
// });

// // POST /faculty/myapply - Submit an application
// router.post('/myapply', authenticateJWT, async (req, res) => {
//     try {
//         const {
//             name,
//             email,
//             phone,
//             coverLetter,
//             position,
//             department,
//             expertise,
//             jdate,
//             rdate,
//             v_id
//         } = req.body;
        
//         const userId = req.user.userId;
//         const user = await User.findById(userId);
        
//         if (!user) {
//             return res.status(404).json({ error: 'User not found' });
//         }
        
//         // Add new faculty member
//         user.faculty.push({
//             name,
//             email,
//             phone,
//             coverLetter,
//             position,
//             department,
//             expertise,
//             joinDate: new Date(jdate),
//             retDate: new Date(rdate),
//             retired: false
//         });
        
//         // Remove the applied vacancy
//         user.apply = user.apply.filter(vacancy => vacancy._id.toString() !== v_id);
        
//         await user.save();
        
//         res.json({ message: 'Application submitted successfully' });
//     } catch (error) {
//         console.error('Error submitting application:', error);
//         res.status(500).json({ error: 'Server error' });
//     }
// });

// module.exports = router;


// backend/routes/faculty.js
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Middleware to authenticate user using JWT
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (authHeader) {
        const token = authHeader.split(' ')[1];
        
        jwt.verify(token, JWT_SECRET, (err, user) => {
            if (err) {
                return res.sendStatus(403);
            }
            
            req.user = user;
            next();
        });
    } else {
        res.sendStatus(401);
    }
};

// GET /faculty/faculties - Get all faculties for the authenticated user
router.get('/faculties', authenticateJWT, async (req, res) => {
    try {
        const userId = req.user.userId;
        const user = await User.findById(userId);
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        // Update retirement status
        const currentDate = new Date();
        const updatedFaculty = user.faculty.map(faculty => {
            const retDate = new Date(faculty.retDate);
            return {
                ...faculty.toObject(),
                retired: retDate < currentDate
            };
        });
        
        // Save updated faculty with retirement status
        user.faculty = updatedFaculty;
        await user.save();
        
        // Return only non-retired faculty
        const nonRetiredFaculty = updatedFaculty.filter(faculty => !faculty.retired);
        res.json(nonRetiredFaculty);
    } catch (error) {
        console.error('Error fetching faculties:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /faculty/vacancy - Get all vacancies
router.get('/vacancy', authenticateJWT, async (req, res) => {
    try {
        const userId = req.user.userId;
        const user = await User.findById(userId);
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        res.json(user.apply);
    } catch (error) {
        console.error('Error fetching vacancies:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// POST /faculty/vacancy - Add a new vacancy
router.post('/vacancy', authenticateJWT, async (req, res) => {
    try {
        const {
            position,
            department,
            expertise,
            deadline,
            description
        } = req.body;
        
        const userId = req.user.userId;
        const user = await User.findById(userId);
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        // Add new vacancy
        user.apply.push({
            position,
            department,
            expertise,
            deadline: new Date(deadline),
            retired: false
        });
        
        await user.save();
        
        res.json({ message: 'Vacancy added successfully' });
    } catch (error) {
        console.error('Error adding vacancy:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// POST /faculty/myapply - Submit an application
router.post('/myapply', authenticateJWT, async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            coverLetter,
            position,
            department,
            expertise,
            jdate,
            rdate,
            v_id
        } = req.body;
        
        const userId = req.user.userId;
        const user = await User.findById(userId);
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        // Add new faculty member
        user.faculty.push({
            name,
            email,
            phone,
            coverLetter,
            position,
            department,
            expertise,
            joinDate: new Date(jdate),
            retDate: new Date(rdate),
            retired: false
        });
        
        // Remove the applied vacancy
        user.apply = user.apply.filter(vacancy => vacancy._id.toString() !== v_id);
        
        await user.save();
        
        res.json({ message: 'Application submitted successfully' });
    } catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
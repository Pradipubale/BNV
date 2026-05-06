const express = require('express');
const router = express.Router();
const multer = require('multer');
const {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    exportUsersCsv
} = require('../controllers/userController');

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
const upload = multer({ storage });

router.route('/export/csv').get(exportUsersCsv);
router.route('/')
    .post(upload.single('profile'), createUser)
    .get(getUsers);

router.route('/:id')
    .get(getUserById)
    .put(upload.single('profile'), updateUser)
    .delete(deleteUser);

module.exports = router;

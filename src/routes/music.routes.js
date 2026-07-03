/*const express = require('express');
const musicController = require("../controllers/music.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage()
});

const router = express.Router();

router.post(
    "/upload",
    authMiddleware.authArtists,
    upload.single("music"),
    musicController.createMusic
);

router.post(
    "/album",
    authMiddleware.authArtists,
    musicController.createAlbum
);

router.get(
    "/album",
    authMiddleware.authUser,
    musicController.getAllAlbums
);

router.get(
    "/",
    authMiddleware.authUser,
    musicController.getAllMusics
);

router.get(
    "/albums",
    authMiddleware.authUser,
    musicController.getAllAlbums
);

module.exports = router;*/





const express = require('express');
const musicController = require("../controllers/music.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage()
});

const router = express.Router();

router.post(
    "/upload",
    authMiddleware.authArtists,
    upload.single("music"),
    musicController.createMusic
);

router.post(
    "/album",
    authMiddleware.authArtists,
    musicController.createAlbum
);

router.get(
    "/album",
    musicController.authUser,
    musicController.getAllAlbums
);

router.get(
    "/",
    musicController.authUser,
    musicController.getAllMusics
);

router.get(
    "/albums",
    musicController.authUser,
    musicController.getAllAlbums
);

router.get(
    "/album/:albumId",
    musicController.authUser,
    musicController.getAlbumById
);

module.exports = router;
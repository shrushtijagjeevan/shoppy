
const express = require("express");
const {addBanner, getBanners, updateBanner, getBannerByName}= require("../controller/BannerController")
const router = require("express").Router();

router.post("/add",addBanner);
router.get("/getBanner",getBanners);
router.put("/updateBanner/:id",updateBanner);
router.get("/getBanner/:BannerName",getBannerByName);


module.exports = router;
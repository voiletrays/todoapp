import {Router} from "express";

const router = Router();

router.get("/", (req, res) => {
  res.send("Get User");
});

router.post("/", (req, res) => {
  res.send("Create User");
});

export default router;


import express from "express";
import passport from "passport";

const router = express.Router();

router.get(
  "/",
  passport.authenticate("github", { scope: ["user:email"] }),
);

router.get(
  "/callback",
  passport.authenticate("github", {
    failureRedirect: "/login", 
    session: false,
  }),
  (req, res) => {
    res.json(req.user);
  },
);

export default router;

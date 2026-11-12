import express from "express";
import ctrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// Public: anyone can read (GET)
// Admin only: add / update / delete
const admin = [authCtrl.requireSignin, authCtrl.isAdmin];

router.route("/api/projects")
  .get(ctrl.list)
  .post(...admin, ctrl.create)
  .delete(...admin, ctrl.removeAll);

router.route("/api/projects/:id")
  .get(ctrl.read)
  .put(...admin, ctrl.update)
  .delete(...admin, ctrl.remove);

export default router;

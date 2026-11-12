import express from "express";
import ctrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// Public: anyone can send a message (POST) from the Contact form
// Signed in users (user or admin) can view the messages
// Admin only: update / delete
const admin = [authCtrl.requireSignin, authCtrl.isAdmin];

router.route("/api/contacts")
  .get(authCtrl.requireSignin, ctrl.list)
  .post(ctrl.create)
  .delete(...admin, ctrl.removeAll);

router.route("/api/contacts/:id")
  .get(authCtrl.requireSignin, ctrl.read)
  .put(...admin, ctrl.update)
  .delete(...admin, ctrl.remove);

export default router;

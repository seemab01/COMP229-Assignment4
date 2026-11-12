import express from "express";
import ctrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// POST /api/users = sign up (public, always creates role "user")
// GET list / delete all = admin only
router.route("/api/users")
  .get(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.list)
  .post(ctrl.create)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, ctrl.removeAll);

// read / update / delete: own account (or admin)
router.route("/api/users/:id")
  .get(authCtrl.requireSignin, authCtrl.hasAuthorization, ctrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, ctrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, ctrl.remove);

export default router;

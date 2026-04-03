import express from "express";
import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
  getSummary
} from "../controllers/record.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { checkRole } from "../middlewares/role.middleware.js";

const router = express.Router();


router.route("/create").post(
    authMiddleware,
    checkRole("admin"),
    createRecord
);

router.route("/:id").put(
    authMiddleware,
    checkRole("admin"),
    updateRecord
    );

router.route("/:id").delete(
    authMiddleware,
    checkRole("admin"),
    deleteRecord
);


router.route("/").get(
    authMiddleware,
    getRecords
);


router.route("/summary").get(
    authMiddleware,
    checkRole("analyst", "admin"), 
    getSummary
);

export default router;
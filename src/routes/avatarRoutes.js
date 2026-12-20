import { Router } from "express";
import {
  handleAvatarByInitials,
  handleAvatarByName,
  handleRandomAvatar,
} from "../controllers/avatar.controller.js";

const router = Router();

router.get("/", handleAvatarByName);
router.get("/random", handleRandomAvatar);
router.get("/initials", handleAvatarByInitials);

export default router;
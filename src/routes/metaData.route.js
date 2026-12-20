import { Router } from "express";
import { getMetaData } from "../controllers/metaData.controller.js";

const metaDataRouter = Router();

metaDataRouter.get("/", getMetaData);

export default metaDataRouter;

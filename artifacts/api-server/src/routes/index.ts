import { Router, type IRouter } from "express";
import healthRouter from "./health";
import subscribeRouter from "./subscribe";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(subscribeRouter);
router.use(adminRouter);

export default router;

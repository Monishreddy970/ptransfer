import { Router, type IRouter } from "express";
import healthRouter from "./health";
import approvalRouter from "./approval";

const router: IRouter = Router();

router.use(healthRouter);
router.use(approvalRouter);

export default router;

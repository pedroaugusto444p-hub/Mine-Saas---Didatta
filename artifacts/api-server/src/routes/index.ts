import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import materiaisRouter from "./materiais";
import downloadsRouter from "./downloads";
import webhooksRouter from "./webhooks";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(materiaisRouter);
router.use(downloadsRouter);
router.use(webhooksRouter);

export default router;

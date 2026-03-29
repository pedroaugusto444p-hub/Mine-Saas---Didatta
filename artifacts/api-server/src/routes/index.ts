import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import materiaisRouter from "./materiais";
import downloadsRouter from "./downloads";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(materiaisRouter);
router.use(downloadsRouter);

export default router;

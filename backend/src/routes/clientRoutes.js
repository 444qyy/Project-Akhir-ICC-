import { Router } from "express";
import { clientController } from "../controllers/cilentController.js";

export const router = Router();

router.get("/client", clientController.get)
router.post("/client", clientController.create)
router.put("/client/:id", clientController.update)
router.delete("/client/:id", clientController.delete)
router.get("/client/search", clientController.search)

export default router;
import { Router, type IRouter } from "express";
import { PredictApprovalBody, PredictApprovalResponse } from "@workspace/api-zod";
import { scoreApplicant } from "../lib/approvalScoring";

const router: IRouter = Router();

router.post("/approval/predict", async (req, res): Promise<void> => {
  const parsed = PredictApprovalBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid applicant input");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const result = scoreApplicant(parsed.data);
  res.json(PredictApprovalResponse.parse(result));
});

export default router;

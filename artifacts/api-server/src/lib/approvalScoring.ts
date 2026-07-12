import type { z } from "zod";
import type { PredictApprovalBody, PredictApprovalResponse } from "@workspace/api-zod";

type ApplicantInput = z.infer<typeof PredictApprovalBody>;
type ApprovalResult = z.infer<typeof PredictApprovalResponse>;

/**
 * Deterministic, explainable scoring model for credit card approval.
 *
 * This mirrors the kind of signals a real underwriting model would weigh
 * (income, employment stability, existing debt behavior, and household
 * burden) and combines them into a 0-100 score. It is rule-based rather
 * than a trained classifier, but every input genuinely affects the score
 * and the reasons are derived directly from the computation.
 */
export function scoreApplicant(input: ApplicantInput): ApprovalResult {
  let score = 50;
  const reasons: string[] = [];

  // --- Income ---
  const perCapitaIncome = input.annualIncome / Math.max(input.familyMembers, 1);
  if (input.annualIncome >= 100000) {
    score += 18;
    reasons.push("Strong annual income");
  } else if (input.annualIncome >= 50000) {
    score += 8;
    reasons.push("Solid annual income");
  } else if (input.annualIncome >= 25000) {
    score += 0;
  } else {
    score -= 15;
    reasons.push("Low annual income relative to typical approval thresholds");
  }

  if (perCapitaIncome < 10000) {
    score -= 8;
    reasons.push("Income is stretched thin across household size");
  } else if (perCapitaIncome >= 40000) {
    score += 5;
  }

  // --- Employment stability ---
  if (input.yearsEmployed <= 0) {
    if (input.incomeType === "pensioner") {
      score += 4;
      reasons.push("Stable pension income");
    } else if (input.incomeType === "student") {
      score -= 10;
      reasons.push("No steady employment history (student)");
    } else {
      score -= 12;
      reasons.push("Currently unemployed or no verifiable employment");
    }
  } else if (input.yearsEmployed < 1) {
    score -= 5;
    reasons.push("Less than a year at current employment");
  } else if (input.yearsEmployed >= 5) {
    score += 12;
    reasons.push("Long, stable employment history");
  } else if (input.yearsEmployed >= 2) {
    score += 6;
    reasons.push("Steady recent employment history");
  }

  if (input.incomeType === "commercial_associate" || input.incomeType === "state_servant") {
    score += 3;
  }

  // --- Credit / EMI behavior ---
  score += Math.min(input.emiPaidOff, 10) * 2;
  if (input.emiPaidOff >= 5) {
    reasons.push("Consistent history of paying off EMIs on time");
  }

  score -= input.emiPastDues * 9;
  if (input.emiPastDues >= 3) {
    reasons.push("Multiple past-due or delinquent payments");
  } else if (input.emiPastDues > 0) {
    reasons.push("Recent history of late payments");
  } else {
    score += 4;
    reasons.push("No history of late or delinquent payments");
  }

  // --- Existing debt load ---
  if (input.numberOfLoans >= 5) {
    score -= 14;
    reasons.push("High number of currently open loans/credit accounts");
  } else if (input.numberOfLoans >= 3) {
    score -= 6;
    reasons.push("Several currently open loans/credit accounts");
  } else if (input.numberOfLoans === 0) {
    score += 5;
  }

  // --- Assets ---
  if (input.ownRealty === "yes") {
    score += 6;
    reasons.push("Owns real estate, a sign of financial stability");
  }
  if (input.ownCar === "yes") {
    score += 3;
  }
  if (
    input.housingType === "house_or_apartment" ||
    input.housingType === "co_op_apartment" ||
    input.housingType === "office_apartment"
  ) {
    score += 3;
  } else if (input.housingType === "with_parents") {
    score -= 2;
  } else if (input.housingType === "municipal_apartment" || input.housingType === "rented_apartment") {
    score -= 1;
  }

  // --- Education ---
  if (input.education === "academic_degree") {
    score += 8;
    reasons.push("Advanced academic qualification");
  } else if (input.education === "higher_education") {
    score += 5;
  } else if (input.education === "lower_secondary") {
    score -= 3;
  }

  // --- Household / family stability ---
  if (input.familyStatus === "married" || input.familyStatus === "civil_marriage") {
    score += 3;
  } else if (input.familyStatus === "widow" || input.familyStatus === "separated") {
    score -= 2;
  }

  if (input.familyMembers >= 5) {
    score -= 4;
    reasons.push("Larger household increases financial obligations");
  }

  // --- Age ---
  if (input.ageYears < 21) {
    score -= 8;
    reasons.push("Very limited credit history expected at this age");
  } else if (input.ageYears >= 25 && input.ageYears <= 60) {
    score += 4;
  } else if (input.ageYears > 70) {
    score -= 3;
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  const riskLevel: ApprovalResult["riskLevel"] =
    score >= 70 ? "low" : score >= 45 ? "medium" : "high";
  const decision: ApprovalResult["decision"] = score >= 55 ? "approved" : "declined";

  if (reasons.length === 0) {
    reasons.push("Profile is within an average range across all factors");
  }

  return { decision, score, riskLevel, reasons };
}

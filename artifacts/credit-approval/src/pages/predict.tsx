import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle2, XCircle, AlertCircle, RefreshCcw } from "lucide-react";

import { usePredictApproval } from "@workspace/api-client-react";
import type { ApplicantInput, ApprovalResult } from "@workspace/api-client-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const applicantSchema = z.object({
  gender: z.enum(['male', 'female'], { required_error: "Select a gender" }),
  ageYears: z.coerce.number({ required_error: "Required" }).min(18, "Must be at least 18").max(100, "Invalid age"),
  familyStatus: z.enum(['married', 'single', 'civil_marriage', 'separated', 'widow'], { required_error: "Required" }),
  familyMembers: z.coerce.number().int().min(1, "Must be at least 1"),
  education: z.enum(['secondary', 'higher_education', 'incomplete_higher', 'lower_secondary', 'academic_degree'], { required_error: "Required" }),
  
  incomeType: z.enum(['working', 'commercial_associate', 'pensioner', 'state_servant', 'student'], { required_error: "Required" }),
  annualIncome: z.coerce.number().min(0, "Cannot be negative"),
  yearsEmployed: z.coerce.number(),
  housingType: z.enum(['house_or_apartment', 'with_parents', 'municipal_apartment', 'rented_apartment', 'office_apartment', 'co_op_apartment'], { required_error: "Required" }),
  ownRealty: z.enum(['yes', 'no'], { required_error: "Required" }),
  ownCar: z.enum(['yes', 'no'], { required_error: "Required" }),

  numberOfLoans: z.coerce.number().int().min(0, "Cannot be negative"),
  emiPaidOff: z.coerce.number().int().min(0, "Cannot be negative"),
  emiPastDues: z.coerce.number().int().min(0, "Cannot be negative"),
});

export default function Predict() {
  const [result, setResult] = useState<ApprovalResult | null>(null);
  
  const form = useForm<ApplicantInput>({
    resolver: zodResolver(applicantSchema),
    defaultValues: {
      gender: undefined,
      ageYears: 30,
      familyStatus: undefined,
      familyMembers: 1,
      education: undefined,
      incomeType: undefined,
      annualIncome: 50000,
      yearsEmployed: 5,
      housingType: undefined,
      ownRealty: "no",
      ownCar: "no",
      numberOfLoans: 1,
      emiPaidOff: 0,
      emiPastDues: 0,
    } as any,
  });

  const predictMutation = usePredictApproval();

  function onSubmit(data: ApplicantInput) {
    predictMutation.mutate(
      { data },
      {
        onSuccess: (res) => {
          setResult(res);
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      }
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="mr-2 w-4 h-4" />
          Back to Home
        </Link>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Evaluate Profile</h1>
                <p className="text-muted-foreground mt-2">Fill in your details below to get an instant, accurate prediction.</p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  
                  {/* Personal Profile */}
                  <Card className="shadow-sm border-border/60">
                    <CardHeader>
                      <CardTitle className="text-lg">Personal Profile</CardTitle>
                      <CardDescription>Basic demographic information.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid sm:grid-cols-2 gap-6">
                      <FormField control={form.control} name="gender" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="ageYears" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="familyStatus" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Family Status</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="single">Single</SelectItem>
                              <SelectItem value="married">Married</SelectItem>
                              <SelectItem value="civil_marriage">Civil Marriage</SelectItem>
                              <SelectItem value="separated">Separated</SelectItem>
                              <SelectItem value="widow">Widow</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="familyMembers" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Family Members</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="education" render={({ field }) => (
                        <FormItem className="sm:col-span-2">
                          <FormLabel>Education Level</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select education" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="lower_secondary">Lower Secondary</SelectItem>
                              <SelectItem value="secondary">Secondary / High School</SelectItem>
                              <SelectItem value="incomplete_higher">Incomplete Higher</SelectItem>
                              <SelectItem value="higher_education">Higher Education (Bachelor's)</SelectItem>
                              <SelectItem value="academic_degree">Academic Degree (Master's/PhD)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </CardContent>
                  </Card>

                  {/* Income & Employment */}
                  <Card className="shadow-sm border-border/60">
                    <CardHeader>
                      <CardTitle className="text-lg">Financial & Housing</CardTitle>
                      <CardDescription>Income sources and living situation.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid sm:grid-cols-2 gap-6">
                      <FormField control={form.control} name="incomeType" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Income Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select income type" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="working">Working Professional</SelectItem>
                              <SelectItem value="commercial_associate">Business / Associate</SelectItem>
                              <SelectItem value="pensioner">Pensioner / Retired</SelectItem>
                              <SelectItem value="state_servant">State Servant</SelectItem>
                              <SelectItem value="student">Student</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="annualIncome" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Annual Income (USD)</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="yearsEmployed" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Years Employed</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                          <FormDescription>Enter 0 if unemployed</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="housingType" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Housing Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select housing" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="house_or_apartment">House / Apartment</SelectItem>
                              <SelectItem value="rented_apartment">Rented Apartment</SelectItem>
                              <SelectItem value="with_parents">Living with Parents</SelectItem>
                              <SelectItem value="municipal_apartment">Municipal Apartment</SelectItem>
                              <SelectItem value="office_apartment">Office Apartment</SelectItem>
                              <SelectItem value="co_op_apartment">Co-op Apartment</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="ownRealty" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Own Real Estate?</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="yes">Yes</SelectItem>
                              <SelectItem value="no">No</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="ownCar" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Own a Car?</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="yes">Yes</SelectItem>
                              <SelectItem value="no">No</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </CardContent>
                  </Card>

                  {/* Credit History */}
                  <Card className="shadow-sm border-border/60">
                    <CardHeader>
                      <CardTitle className="text-lg">Credit History</CardTitle>
                      <CardDescription>Past loans and repayment reliability.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid sm:grid-cols-3 gap-6">
                      <FormField control={form.control} name="numberOfLoans" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Open Loans</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                          <FormDescription>Active accounts</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="emiPaidOff" render={({ field }) => (
                        <FormItem>
                          <FormLabel>EMIs Paid Off</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                          <FormDescription>On-time payments</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="emiPastDues" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Past Dues</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                          <FormDescription>Delinquent payments</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </CardContent>
                  </Card>

                  <div className="pt-4 flex justify-end">
                    <Button 
                      type="submit" 
                      size="lg" 
                      disabled={predictMutation.isPending}
                      className="w-full sm:w-auto h-12 px-8 text-base shadow-md"
                    >
                      {predictMutation.isPending ? (
                        <>
                          <RefreshCcw className="mr-2 h-5 w-5 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Generate Prediction"
                      )}
                    </Button>
                  </div>
                  
                  {predictMutation.isError && (
                    <div className="p-4 bg-destructive/10 text-destructive rounded-lg flex items-start gap-3 mt-4">
                      <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                      <div>
                        <h4 className="font-semibold">Prediction Failed</h4>
                        <p className="text-sm opacity-90">
                          {predictMutation.error?.data?.error || "An unexpected error occurred. Please try again."}
                        </p>
                      </div>
                    </div>
                  )}

                </form>
              </Form>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
            >
              <Card className="overflow-hidden border-border/50 shadow-xl">
                <div className={`h-2 w-full ${result.decision === 'approved' ? 'bg-emerald-500' : 'bg-destructive'}`} />
                <CardContent className="pt-10 pb-12 px-8 text-center flex flex-col items-center">
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
                    className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-inner ${
                      result.decision === 'approved' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400'
                    }`}
                  >
                    {result.decision === 'approved' ? <CheckCircle2 className="w-12 h-12" /> : <XCircle className="w-12 h-12" />}
                  </motion.div>

                  <h2 className="text-3xl font-bold tracking-tight mb-2">
                    {result.decision === 'approved' ? "You're likely approved!" : "Application likely declined."}
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-md">
                    Based on the profile provided, our model evaluated your risk and generated the following assessment.
                  </p>

                  <div className="w-full max-w-md p-6 bg-muted/40 rounded-2xl border border-border/50 space-y-6">
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Approval Score</span>
                        <span className="text-3xl font-bold tracking-tight">{result.score.toFixed(0)}<span className="text-lg text-muted-foreground font-normal">/100</span></span>
                      </div>
                      <Progress value={result.score} className={`h-3 ${result.decision === 'approved' ? '[&>div]:bg-emerald-500' : '[&>div]:bg-destructive'}`} />
                    </div>

                    <div className="flex items-center justify-between py-2 border-t border-border/50">
                      <span className="text-sm font-medium text-muted-foreground">Risk Level</span>
                      <Badge variant={result.riskLevel === 'low' ? 'success' : result.riskLevel === 'medium' ? 'warning' : 'destructive'} className="uppercase tracking-wider text-[10px] px-2.5 py-1">
                        {result.riskLevel} Risk
                      </Badge>
                    </div>
                  </div>

                  <div className="w-full max-w-md mt-8 text-left">
                    <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4">Key Factors</h4>
                    <ul className="space-y-3">
                      {result.reasons.map((reason, i) => (
                        <motion.li 
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + (i * 0.1) }}
                          className="flex items-start gap-3 bg-background border border-border/60 p-3 rounded-xl shadow-sm"
                        >
                          {result.decision === 'approved' ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                          )}
                          <span className="text-sm leading-relaxed">{reason}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    variant="outline" 
                    className="mt-10 h-12 px-8"
                    onClick={() => {
                      setResult(null);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    <RefreshCcw className="mr-2 h-4 w-4" />
                    Evaluate Another Profile
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Camera, BarChart3, Bot, CalendarDays, Users, ShieldCheck, DollarSign, Mail, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";

export default function AgroVisionAI() {
  const [pricing, setPricing] = useState("");
  const [demoStep, setDemoStep] = useState(0);
  const [customerType, setCustomerType] = useState("");
  const [pricingModel, setPricingModel] = useState("");
  const [reasonablePrice, setReasonablePrice] = useState("");
  const [priceReason, setPriceReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handlePricingSubmit() {
    if (!customerType || !pricingModel || !reasonablePrice || !priceReason) {
      alert("Please complete all fields before submitting.");
      return;
    }

    setIsSubmitting(true);

    const { error } = await supabase.from("pricing_responses").insert([
      {
        customer_type: customerType,
        pricing_model: pricingModel,
        reasonable_price: reasonablePrice,
        price_reason: priceReason,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
      return;
    }

    alert("Thank you! Your response has been saved.");
    setCustomerType("");
    setPricingModel("");
    setReasonablePrice("");
    setPriceReason("");
    setPricing("");
  }

  const demoSteps = [
    {
      label: "Step 1",
      title: "Capture Image",
      icon: "📸",
      main: "Leaf image uploaded",
      text: "Take or upload a photo from a smartphone or drone.",
    },
    {
      label: "Step 2",
      title: "AI Detection",
      icon: "🔍",
      main: "Possible disease detected",
      text: "The system analyzes visible plant symptoms from the image.",
    },
    {
      label: "Step 3",
      title: "Severity Score",
      icon: "📊",
      main: "Severity: Medium",
      text: "Users see how serious the issue may be before taking action.",
    },
    {
      label: "Step 4",
      title: "AI Guidance",
      icon: "🤖",
      main: "Suggested next steps",
      text: "The chatbot explains the issue in simple language and suggests action.",
    },
    {
      label: "Step 5",
      title: "Expert Support",
      icon: "👨‍🌾",
      main: "Connect with expert",
      text: "Users can request support from agronomists or advisors when needed.",
    },
  ];

  const customerTypes = [
    "Commercial Producer",
    "Greenhouse Grower",
    "Agronomist / Crop Advisor",
    "Household Gardener",
    "Insurance Provider",
    "Agri-input Provider",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Leaf className="h-7 w-7" />
            AgroVision AI
          </div>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#solution">Solution</a>
            <a href="#prototype">Prototype</a>
            <a href="#pricing">Willingness to Pay</a>
            <a href="#interview">Book Interview</a>
            <a href="#about">About</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="mb-4 inline-flex rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
            AI-powered crop disease detection
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Detect early. Act smart. Protect your crops.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            AgroVision AI helps farmers, greenhouse growers, agronomists, and gardeners identify plant health issues from images, estimate severity, and take faster action.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="rounded-2xl px-6 py-6 text-base">
              <a href="#interview">Book Validation Interview</a>
            </Button>
            <Button asChild variant="outline" className="rounded-2xl px-6 py-6 text-base">
              <a href="#demo">See How It Works</a>
            </Button>
          </div>
        </motion.div>

        <div className="rounded-[2rem] bg-slate-50 p-6 shadow-sm">
          <div className="grid gap-4">
            <Card className="rounded-3xl">
              <CardContent className="flex items-center gap-4 p-5">
                <Camera className="h-10 w-10 text-green-700" />
                <div>
                  <h3 className="font-bold">Upload Leaf Image</h3>
                  <p className="text-sm text-slate-600">Smartphone or drone image input</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl">
              <CardContent className="flex items-center gap-4 p-5">
                <BarChart3 className="h-10 w-10 text-green-700" />
                <div>
                  <h3 className="font-bold">Severity Analysis</h3>
                  <p className="text-sm text-slate-600">Understand how serious the problem is</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl">
              <CardContent className="flex items-center gap-4 p-5">
                <Bot className="h-10 w-10 text-green-700" />
                <div>
                  <h3 className="font-bold">AI Guidance</h3>
                  <p className="text-sm text-slate-600">Clear next steps and expert support</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="solution" className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold md:text-4xl">The problem we solve</h2>
          <p className="mt-4 max-w-3xl text-slate-600">
            Plant diseases and pests are often detected late because diagnosis still relies heavily on manual inspection, online searching, or waiting for expert advice. Delayed detection can increase spread, damage crops, and slow decision-making.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["Manual detection", "Visual scouting is slow and easy to miss early symptoms."],
              ["Delayed response", "Waiting for expert advice can take days."],
              ["Limited tools", "Current tools often lack severity and practical next steps."],
            ].map(([title, text]) => (
              <Card key={title} className="rounded-3xl">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-slate-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold md:text-4xl">Who we serve</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["Commercial Producers", "Large, medium, and small farms needing faster crop health decisions."],
              ["Greenhouse Growers", "Managers and operators dealing with plant health issues in controlled environments."],
              ["Agronomists", "Crop advisors supporting farmers with diagnosis and recommendations."],
              ["Household Gardeners", "Urban, suburban, and rural users needing simple plant care support."],
              ["Insurance Providers", "Organizations needing better documentation for crop damage assessment."],
              ["Agri-input Providers", "Suppliers who can support action after diagnosis."],
            ].map(([title, text]) => (
              <Card key={title} className="rounded-3xl">
                <CardContent className="p-6">
                  <Users className="mb-4 h-8 w-8 text-green-700" />
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-slate-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="prototype" className="bg-slate-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold md:text-4xl">Prototype Preview</h2>
          <p className="mt-4 max-w-3xl text-slate-300">
            A simple field-ready workflow: upload image, receive diagnosis, view severity, and get next-step guidance.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {[
              [Camera, "Capture", "Take or upload a plant image."],
              [Leaf, "Detect", "Identify likely disease or pest issue."],
              [BarChart3, "Severity", "Estimate low, medium, or high severity."],
              [Bot, "Action", "Receive simple guidance and expert options."],
            ].map(([Icon, title, text]) => (
              <Card key={title} className="rounded-3xl bg-white text-slate-900">
                <CardContent className="p-6">
                  <Icon className="mb-4 h-8 w-8 text-green-700" />
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-slate-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="demo" className="px-6 py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl">How It Works</h2>
            <p className="mt-4 text-slate-600">
              A mobile-first workflow designed for farmers, greenhouse growers, gardeners, and agronomists.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
            <div className="mx-auto w-[300px] rounded-[2.5rem] border-8 border-slate-900 bg-slate-900 p-3 shadow-2xl">
              <div className="rounded-[2rem] bg-white p-5 min-h-[560px]">
                <div className="mx-auto mb-5 h-1.5 w-20 rounded-full bg-slate-300" />

                <motion.div
                  key={demoStep}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex min-h-[470px] flex-col"
                >
                  <p className="text-sm font-semibold text-green-700">{demoSteps[demoStep].label}</p>
                  <h3 className="mt-2 text-2xl font-bold">{demoSteps[demoStep].title}</h3>

                  <div className="mt-6 flex h-48 items-center justify-center rounded-3xl bg-green-50 text-6xl">
                    {demoSteps[demoStep].icon}
                  </div>

                  <div className="mt-6 rounded-3xl border bg-slate-50 p-4">
                    <p className="font-bold">{demoSteps[demoStep].main}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{demoSteps[demoStep].text}</p>
                  </div>

                  {demoStep === 2 && (
                    <div className="mt-5">
                      <div className="mb-2 flex justify-between text-sm font-medium">
                        <span>Disease severity</span>
                        <span>62%</span>
                      </div>
                      <div className="h-3 rounded-full bg-slate-200">
                        <div className="h-3 w-[62%] rounded-full bg-green-700" />
                      </div>
                    </div>
                  )}

                  {demoStep === 3 && (
                    <div className="mt-5 space-y-2 text-sm">
                      <div className="rounded-2xl bg-slate-100 p-3">What should I do next?</div>
                      <div className="rounded-2xl bg-green-100 p-3">Check nearby leaves, isolate affected plants, and consult an expert if severity increases.</div>
                    </div>
                  )}

                  <div className="mt-auto flex justify-center gap-2 pt-6">
                    {demoSteps.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setDemoStep(index)}
                        className={`h-2.5 rounded-full transition-all ${index === demoStep ? "w-8 bg-green-700" : "w-2.5 bg-slate-300"}`}
                        aria-label={`Go to demo step ${index + 1}`}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold">From image to action in five simple steps</h3>
              <div className="mt-6 grid gap-3">
                {demoSteps.map((step, index) => (
                  <button
                    key={step.title}
                    onClick={() => setDemoStep(index)}
                    className={`rounded-3xl border p-4 text-left transition ${demoStep === index ? "border-green-700 bg-green-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{step.icon}</span>
                      <div>
                        <p className="font-bold">{step.title}</p>
                        <p className="text-sm text-slate-600">{step.text}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Willingness to Pay</h2>
            <p className="mt-4 text-slate-600">
              Help us validate pricing. We are exploring monthly subscription, pay-per-use, and pilot pricing models.
            </p>
            <div className="mt-6 grid gap-3">
              {[
                "$5–$10 / month",
                "$19.97 / month",
                "$29.99+ / month",
                "Pay-per-use",
                "Seasonal plan",
              ].map((option) => (
                <button
                  key={option}
                  onClick={() => setPricing(option)}
                  className={`rounded-2xl border p-4 text-left font-semibold ${pricing === option ? "border-green-700 bg-green-50" : "border-slate-200"}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <Card className="rounded-3xl">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold">Quick validation form</h3>
              <div className="mt-5 grid gap-4">
                <select
                  className="rounded-2xl border p-3"
                  value={customerType}
                  onChange={(e) => setCustomerType(e.target.value)}
                >
                  <option value="">Select customer type</option>
                  {customerTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
                <select
                  className="rounded-2xl border p-3"
                  value={pricingModel}
                  onChange={(e) => setPricingModel(e.target.value)}
                >
                  <option value="">Preferred pricing model</option>
                  <option value="Monthly subscription">Monthly subscription</option>
                  <option value="Pay-per-use">Pay-per-use</option>
                  <option value="Seasonal plan">Seasonal plan</option>
                  <option value="Enterprise / farm size pricing">Enterprise / farm size pricing</option>
                </select>
                <input
                  className="rounded-2xl border p-3"
                  placeholder="What price feels reasonable?"
                  value={reasonablePrice}
                  onChange={(e) => setReasonablePrice(e.target.value)}
                />
                <textarea
                  className="min-h-28 rounded-2xl border p-3"
                  placeholder="Why does this price make sense to you?"
                  value={priceReason}
                  onChange={(e) => setPriceReason(e.target.value)}
                />
                <Button className="rounded-2xl py-6" onClick={handlePricingSubmit} disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Interest"}
                </Button>
              </div>
              <p className="mt-3 text-xs text-slate-500">This form can later connect to Google Forms, Formspree, Supabase, or Firebase.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="interview" className="bg-green-50 px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <CalendarDays className="mx-auto h-12 w-12 text-green-700" />
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">Book a Validation Interview</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600">
            We are speaking with farmers, greenhouse growers, agronomists, gardeners, insurers, and agri-input providers. This is not a sales call. We are learning from your experience.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button className="rounded-2xl px-6 py-6 text-base">Book 10–15 Minute Interview</Button>
            <Button variant="outline" className="rounded-2xl px-6 py-6 text-base">Join Pilot List</Button>
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold md:text-4xl">About AgroVision AI</h2>
          <p className="mt-4 max-w-4xl text-slate-600">
            AgroVision AI is being developed to make plant health support faster, simpler, and more accessible. Our mission is to help people detect issues earlier, understand severity, and make better crop and plant care decisions.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Card className="rounded-3xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold">Dm. Mehedi Hasan Abid</h3>
                <p className="mt-2 text-slate-600">Founder | AI & Product Lead</p>
              </CardContent>
            </Card>
            <Card className="rounded-3xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold">Dr. JingTao Yao</h3>
                <p className="mt-2 text-slate-600">Technical Lead</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t bg-slate-50 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="font-bold">AgroVision AI</p>
            <p className="text-sm text-slate-600">Detect early. Act smart. Protect your crops.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Mail className="h-4 w-4" />
            Contact: dha921@uregina.ca
          </div>
        </div>
      </footer>
    </div>
  );
}

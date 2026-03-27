import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Banknote,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Plane,
} from "lucide-react";
import { motion } from "motion/react";
import { Link } from "../App";

const services = [
  {
    id: "study-abroad",
    icon: GraduationCap,
    title: "Study Abroad Consultation",
    description:
      "We provide comprehensive guidance for students aspiring to study at top universities around the globe. From shortlisting universities to filing visa applications, we're with you every step of the way.",
    benefits: [
      "University shortlisting based on your profile & goals",
      "Application preparation and submission support",
      "Visa application guidance and documentation help",
      "Pre-departure orientation sessions",
      "Scholarship and funding assistance",
      "Post-arrival support services",
    ],
  },
  {
    id: "loans",
    icon: Banknote,
    title: "Study Loans",
    description:
      "Financing your education abroad is now hassle-free. We partner with leading financial institutions to offer students competitive education loans with flexible repayment terms.",
    benefits: [
      "Loans for 50+ countries including USA, UK, Canada & Australia",
      "Competitive interest rates from partner banks",
      "Flexible repayment plans post-graduation",
      "No collateral options available",
      "Coverage for tuition, living expenses, and travel",
      "Fast approval turnaround times",
    ],
  },
  {
    id: "flights",
    icon: Plane,
    title: "Flight Assistance",
    description:
      "Traveling abroad for the first time? We take the stress out of booking international flights, ensuring you get the best deals and a smooth travel experience.",
    benefits: [
      "Best-price flight deals to all major student destinations",
      "Travel insurance advisory",
      "Layover and transit guidance",
      "Airport pickup coordination support",
      "Baggage and packing tips",
      "Emergency travel support line",
    ],
  },
  {
    id: "part-time",
    icon: Briefcase,
    title: "Part-Time Work Guidance",
    description:
      "Support your living expenses while studying by accessing part-time work opportunities. We connect students with employers and inform you of work regulations in your destination country.",
    benefits: [
      "Job placement assistance in destination countries",
      "Work permit and regulation guidance",
      "Connections with student-friendly employers",
      "Resume and interview preparation support",
      "Work-life-study balance tips",
      "Income planning for international students",
    ],
  },
];

export default function Services() {
  return (
    <div>
      {/* Page header */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl font-bold text-white md:text-5xl">
              Our Services
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Comprehensive support for every stage of your international
              education journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services detail */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-16">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col gap-8 md:flex-row md:items-start ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Icon block */}
                <div className="flex-shrink-0">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
                    <service.icon className="h-10 w-10 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h2 className="font-display text-2xl font-bold text-primary md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.benefits.map((benefit) => (
                      <Card
                        key={benefit}
                        className="border border-border shadow-xs"
                      >
                        <CardContent className="flex items-start gap-3 p-4">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                          <span className="text-sm text-foreground">
                            {benefit}
                          </span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h2 className="font-display text-2xl font-bold text-primary md:text-3xl">
            Interested in Our Services?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Schedule a free consultation with our expert counselors today.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-6 rounded-full bg-primary text-primary-foreground hover:opacity-90"
            data-ocid="services.cta.button"
          >
            <Link to="/contact">Contact Us Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

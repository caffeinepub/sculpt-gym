import {
  Check,
  Clock,
  Dumbbell,
  MapPin,
  Shield,
  Star,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { value: "1500+", label: "Active Members" },
  { value: "50+", label: "Expert Trainers" },
  { value: "3", label: "Locations" },
  { value: "24/7", label: "Access" },
];

const features = [
  {
    icon: Dumbbell,
    title: "World-Class Equipment",
    desc: "Premium machines and free weights from industry-leading brands. Every piece maintained to perfection.",
  },
  {
    icon: Users,
    title: "Expert Trainers",
    desc: "50+ certified trainers dedicated to your transformation. Personalized programs for every fitness level.",
  },
  {
    icon: Clock,
    title: "24/7 Open Access",
    desc: "Train on your schedule. Our facilities are open round-the-clock, because your goals don't have a timetable.",
  },
];

const plans = [
  {
    name: "BASIC",
    price: "₹999",
    period: "/ month",
    features: [
      "Full Gym Access",
      "Locker Room",
      "Basic Equipment",
      "Cardio Zone",
    ],
    featured: false,
  },
  {
    name: "PRO",
    price: "₹1,799",
    period: "/ month",
    features: [
      "Everything in Basic",
      "Personal Trainer (2x/week)",
      "Customized Diet Plan",
      "Body Assessment",
      "Priority Booking",
    ],
    featured: true,
  },
  {
    name: "ELITE",
    price: "₹2,999",
    period: "/ month",
    features: [
      "Everything in Pro",
      "Daily PT Sessions",
      "Nutrition Coaching",
      "Priority Booking",
      "Spa Access",
      "Recovery Therapy",
    ],
    featured: false,
  },
];

const trainers = [
  {
    name: "Arjun Reddy",
    role: "Head Strength Coach",
    bio: "12+ years transforming physiques. Specializes in powerlifting and strength conditioning programs.",
    img: "/assets/generated/trainer-arjun.dim_400x400.jpg",
  },
  {
    name: "Priya Sharma",
    role: "Cardio & HIIT Specialist",
    bio: "Certified in 8 disciplines. Her high-energy HIIT classes have helped 500+ members lose weight and stay fit.",
    img: "/assets/generated/trainer-priya.dim_400x400.jpg",
  },
  {
    name: "Vikram Singh",
    role: "Bodybuilding Expert",
    bio: "Former national champion with 15 years of bodybuilding expertise. Crafts elite physique transformation programs.",
    img: "/assets/generated/trainer-vikram.dim_400x400.jpg",
  },
  {
    name: "Sneha Patel",
    role: "Yoga & Flexibility Coach",
    bio: "RYT-500 certified yoga instructor. Combines traditional yoga with modern mobility science for peak performance.",
    img: "/assets/generated/trainer-sneha.dim_400x400.jpg",
  },
];

const galleryImages = [
  {
    src: "/assets/uploads/2021-06-03-019d2b02-8557-7665-815f-7ffc8b797caa-1.jpg",
    label: "Training Floor",
  },
  {
    src: "/assets/uploads/unnamed_1-019d2b02-876a-7758-a6d8-356f06023b49-2.jpg",
    label: "Free Weights",
  },
  {
    src: "/assets/uploads/unnamed_2-019d2b02-8829-72df-ba1c-f18f763ad970-3.jpg",
    label: "Cardio Zone",
  },
  {
    src: "/assets/uploads/unnamed_2-019d2b02-88a2-7659-be75-efba3765f48d-4.jpg",
    label: "Equipment Hall",
  },
];

const testimonialSnippets = [
  {
    name: "Rahul K.",
    text: "Best gym in Hyderabad! The trainers are incredibly supportive.",
    rating: 5,
  },
  {
    name: "Ananya M.",
    text: "Sculpt Gym transformed my life. Lost 15kg in 6 months!",
    rating: 5,
  },
  {
    name: "Kiran B.",
    text: "Affordable pricing, great equipment, and 24/7 access!",
    rating: 4,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i <= count ? "fill-red-gym text-red-gym" : "text-white/20"}`}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-background">
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          backgroundImage: `url('/assets/uploads/2021-06-03-019d2b02-8557-7665-815f-7ffc8b797caa-1.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.2) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-red-gym/20 border border-red-gym/40 text-red-gym font-display text-xs font-bold tracking-widest px-3 py-1.5 mb-6">
              <Zap className="w-3 h-3" /> HYDERABAD'S PREMIER GYM
            </div>
            <h1 className="font-display text-7xl md:text-8xl lg:text-9xl font-black leading-none mb-6">
              <span className="text-white">GO HEAVY</span>
              <br />
              <span className="text-red-gym">GO HOME.</span>
            </h1>
            <p className="text-muted-foreground text-lg font-light mb-8 max-w-lg leading-relaxed">
              Join 1500+ members who've transformed their bodies at Sculpt Gym.
              World-class equipment, elite trainers, 24/7 access.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#pricing"
                data-ocid="hero.primary_button"
                className="inline-block bg-red-gym hover:bg-red-gym-dark text-white font-display font-bold tracking-widest text-sm px-8 py-4 transition-all duration-200 hover:scale-105"
              >
                START YOUR TRANSFORMATION
              </a>
              <a
                href="/contact"
                data-ocid="hero.secondary_button"
                className="inline-block border border-white/40 hover:border-white text-white font-display font-bold tracking-widest text-sm px-8 py-4 transition-all duration-200"
              >
                GET IN TOUCH
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-red-gym">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-red-gym-dark">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center py-8 px-4"
              >
                <div className="font-display text-4xl font-black text-white">
                  {stat.value}
                </div>
                <div className="text-white/80 text-sm font-medium uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-red-gym font-display text-sm font-bold tracking-widest">
              WHY SCULPT GYM
            </span>
            <h2 className="font-display text-5xl font-black text-white mt-2">
              YOUR PATH TO STRENGTH
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="bg-card border border-border hover:border-red-gym/50 p-8 group transition-all duration-300"
              >
                <div className="w-12 h-1 bg-red-gym mb-6" />
                <f.icon className="w-10 h-10 text-red-gym mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-display text-xl font-bold text-white mb-3">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24 bg-secondary/30" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-red-gym font-display text-sm font-bold tracking-widest">
              AFFORDABLE PLANS
            </span>
            <h2 className="font-display text-5xl font-black text-white mt-2">
              SCULPT GYM MEMBERSHIP PLANS
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className={`relative flex flex-col p-8 border ${
                  plan.featured
                    ? "border-red-gym bg-card red-glow scale-105"
                    : "border-border bg-card hover:border-red-gym/40"
                } transition-all duration-300`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-gym text-white font-display text-xs font-bold tracking-widest px-4 py-1">
                    MOST POPULAR
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-display text-2xl font-black text-white mb-4">
                    {plan.name}
                  </h3>
                  <div className="flex items-end gap-1">
                    <span
                      className={`font-display text-5xl font-black ${plan.featured ? "text-red-gym" : "text-white"}`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground text-sm mb-2">
                      {plan.period}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-sm text-muted-foreground"
                    >
                      <Check className="w-4 h-4 text-red-gym shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="/contact"
                  data-ocid={`pricing.${plan.name.toLowerCase()}.button`}
                  className={`block text-center font-display font-bold tracking-widest text-sm py-3 transition-all duration-200 ${
                    plan.featured
                      ? "bg-red-gym hover:bg-red-gym-dark text-white"
                      : "border border-white/30 hover:border-white text-white"
                  }`}
                >
                  GET STARTED
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINERS */}
      <section className="py-24" id="trainers">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-red-gym font-display text-sm font-bold tracking-widest">
              EXPERT GUIDANCE
            </span>
            <h2 className="font-display text-5xl font-black text-white mt-2">
              MEET YOUR TRAINERS
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainers.map((trainer, i) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border group hover:border-red-gym/50 overflow-hidden transition-all duration-300"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={trainer.img}
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-white">
                    {trainer.name}
                  </h3>
                  <p className="text-red-gym font-display text-sm font-semibold tracking-wider mb-2">
                    {trainer.role}
                  </p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {trainer.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 bg-secondary/20" id="gallery">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-red-gym font-display text-sm font-bold tracking-widest">
              WORLD-CLASS FACILITY
            </span>
            <h2 className="font-display text-5xl font-black text-white mt-2">
              OUR FACILITY
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden group aspect-square"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-0 left-0 right-0 bg-red-gym/90 py-2 px-3">
                  <span className="font-display text-white text-sm font-bold tracking-wider">
                    {img.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS PREVIEW */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-red-gym font-display text-sm font-bold tracking-widest">
              REAL RESULTS
            </span>
            <h2 className="font-display text-5xl font-black text-white mt-2">
              WHAT MEMBERS SAY
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialSnippets.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border p-6"
              >
                <div className="text-red-gym text-4xl font-display font-black leading-none mb-3">
                  "
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {t.text}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white">
                    {t.name}
                  </span>
                  <StarRating count={t.rating} />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="/reviews"
              data-ocid="home.reviews.link"
              className="inline-block border border-red-gym text-red-gym hover:bg-red-gym hover:text-white font-display font-bold tracking-widest text-sm px-8 py-3 transition-all duration-200"
            >
              VIEW ALL REVIEWS
            </a>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        className="py-24 relative"
        style={{
          backgroundImage: `url('/assets/uploads/unnamed_2-019d2b02-88a2-7659-be75-efba3765f48d-4.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-6xl font-black text-white mb-4">
              READY TO <span className="text-red-gym">SCULPT</span> YOUR BODY?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join 1500+ members. Choose your plan and start today.
            </p>
            <a
              href="/contact"
              data-ocid="cta.contact.button"
              className="inline-block bg-red-gym hover:bg-red-gym-dark text-white font-display font-black tracking-widest text-sm px-10 py-4 transition-all duration-200 hover:scale-105"
            >
              CLAIM FREE TRIAL
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

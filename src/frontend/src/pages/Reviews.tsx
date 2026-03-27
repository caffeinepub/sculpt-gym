import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Review } from "../backend";
import { useActor } from "../hooks/useActor";

const SAMPLE_REVIEWS: Review[] = [
  {
    name: "Rahul K.",
    rating: 5n,
    reviewText:
      "Best gym in Hyderabad! The trainers are incredibly supportive and the equipment is top-notch. Completely transformed my fitness journey.",
    timestamp: BigInt(Date.now() - 86400000 * 10),
  },
  {
    name: "Ananya M.",
    rating: 5n,
    reviewText:
      "Sculpt Gym transformed my life. Lost 15kg in 6 months with their Pro plan! The diet planning and personal training sessions are exceptional.",
    timestamp: BigInt(Date.now() - 86400000 * 20),
  },
  {
    name: "Kiran B.",
    rating: 4n,
    reviewText:
      "Affordable pricing, great equipment, and 24/7 access makes this the perfect gym. The atmosphere is always energetic and motivating.",
    timestamp: BigInt(Date.now() - 86400000 * 30),
  },
  {
    name: "Suresh P.",
    rating: 5n,
    reviewText:
      "Joined 3 months ago and already seeing incredible results. Vikram Sir's bodybuilding program is absolutely world-class!",
    timestamp: BigInt(Date.now() - 86400000 * 45),
  },
  {
    name: "Divya N.",
    rating: 5n,
    reviewText:
      "Sneha Ma'am's yoga sessions have completely changed my flexibility and mental wellness. Best investment I've made for my health.",
    timestamp: BigInt(Date.now() - 86400000 * 60),
  },
  {
    name: "Tarun G.",
    rating: 4n,
    reviewText:
      "The facility is immaculate and the trainers are always available. The 24/7 access is a game-changer for my busy schedule.",
    timestamp: BigInt(Date.now() - 86400000 * 75),
  },
];

function StarRating({ count, max = 5 }: { count: number; max?: number }) {
  const stars = Array.from({ length: max }, (_, i) => i);
  return (
    <div className="flex gap-0.5">
      {stars.map((i) => (
        <Star
          key={`star-${i}`}
          className={`w-4 h-4 ${i < count ? "fill-red-gym text-red-gym" : "text-white/20"}`}
        />
      ))}
    </div>
  );
}

function InteractiveStars({
  value,
  onChange,
}: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(i)}
          data-ocid={`reviews.rating.${i}`}
        >
          <Star
            className={`w-6 h-6 transition-colors ${
              i <= (hover || value)
                ? "fill-red-gym text-red-gym"
                : "text-white/30"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function Reviews() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const { data: backendReviews, isLoading } = useQuery<Review[]>({
    queryKey: ["reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllReviews();
    },
    enabled: !!actor && !isFetching,
  });

  const reviews =
    backendReviews && backendReviews.length > 0
      ? backendReviews
      : SAMPLE_REVIEWS;

  const [form, setForm] = useState({ name: "", rating: 0, message: "" });

  const { mutate: submitReview, isPending } = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Backend not ready");
      return actor.submitReview(form.name, BigInt(form.rating), form.message);
    },
    onSuccess: () => {
      toast.success("Review submitted! Thank you.");
      setForm({ name: "", rating: 0, message: "" });
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
    onError: () => toast.error("Failed to submit review. Please try again."),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.rating || !form.message) {
      toast.error("Please fill all fields and select a rating.");
      return;
    }
    submitReview();
  };

  return (
    <div className="bg-background min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 bg-secondary/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-red-gym font-display text-sm font-bold tracking-widest">
              WHAT PEOPLE SAY
            </span>
            <h1 className="font-display text-6xl font-black text-white mt-2">
              MEMBER TESTIMONIALS
            </h1>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Real results from real members. Over 1500+ transformations and
              counting.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div
              className="flex justify-center py-20"
              data-ocid="reviews.loading_state"
            >
              <Loader2 className="w-8 h-8 animate-spin text-red-gym" />
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="reviews.list"
            >
              {reviews.map((review, i) => (
                <motion.div
                  key={`${review.name}-${i}`}
                  data-ocid={`reviews.item.${i + 1}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.08, 0.4) }}
                  viewport={{ once: true }}
                  className="bg-card border border-border p-6 flex flex-col"
                >
                  <div className="text-red-gym text-5xl font-display font-black leading-none mb-4">
                    "
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">
                    {review.reviewText}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-red-gym rounded-full flex items-center justify-center font-display text-xs font-bold text-white">
                        {getInitials(review.name)}
                      </div>
                      <span className="font-display text-sm font-bold text-white">
                        {review.name}
                      </span>
                    </div>
                    <StarRating count={Number(review.rating)} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Submit Review Form */}
      <section className="py-20 bg-secondary/20 border-t border-border">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-red-gym font-display text-sm font-bold tracking-widest">
              SHARE YOUR STORY
            </span>
            <h2 className="font-display text-4xl font-black text-white mt-2">
              LEAVE A REVIEW
            </h2>
          </motion.div>
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            data-ocid="reviews.form"
          >
            <div>
              <Label className="text-white font-display font-bold tracking-wider text-xs mb-2 block">
                YOUR NAME
              </Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                placeholder="Enter your name"
                data-ocid="reviews.name.input"
                className="bg-card border-border text-white placeholder:text-muted-foreground focus:border-red-gym"
              />
            </div>
            <div>
              <Label className="text-white font-display font-bold tracking-wider text-xs mb-2 block">
                RATING
              </Label>
              <InteractiveStars
                value={form.rating}
                onChange={(v) => setForm((p) => ({ ...p, rating: v }))}
              />
            </div>
            <div>
              <Label className="text-white font-display font-bold tracking-wider text-xs mb-2 block">
                YOUR REVIEW
              </Label>
              <Textarea
                value={form.message}
                onChange={(e) =>
                  setForm((p) => ({ ...p, message: e.target.value }))
                }
                placeholder="Tell us about your experience at Sculpt Gym..."
                rows={4}
                data-ocid="reviews.message.textarea"
                className="bg-card border-border text-white placeholder:text-muted-foreground focus:border-red-gym resize-none"
              />
            </div>
            <Button
              type="submit"
              disabled={isPending}
              data-ocid="reviews.submit_button"
              className="w-full bg-red-gym hover:bg-red-gym-dark text-white font-display font-bold tracking-widest text-sm py-6 transition-all"
            >
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {isPending ? "SUBMITTING..." : "SUBMIT REVIEW"}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}

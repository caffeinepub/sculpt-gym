import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

export default function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const { mutate: submitContact, isPending } = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Backend not ready");
      return actor.submitContactForm({
        name: form.name,
        email: form.email,
        message: form.message,
        timestamp: BigInt(Date.now()),
        phone: "",
        destinationCountry: "",
      });
    },
    onSuccess: () => {
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    },
    onError: () => toast.error("Failed to send message. Please try again."),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all fields.");
      return;
    }
    submitContact();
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
              WE'RE HERE FOR YOU
            </span>
            <h1 className="font-display text-6xl font-black text-white mt-2">
              CONTACT US
            </h1>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Questions about membership? Ready to start your transformation?
              Get in touch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-display text-3xl font-black text-white mb-8">
                SEND US A MESSAGE
              </h2>
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                data-ocid="contact.form"
              >
                <div>
                  <Label className="text-white font-display font-bold tracking-wider text-xs mb-2 block">
                    FULL NAME
                  </Label>
                  <Input
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Your full name"
                    data-ocid="contact.name.input"
                    className="bg-card border-border text-white placeholder:text-muted-foreground focus:border-red-gym"
                  />
                </div>
                <div>
                  <Label className="text-white font-display font-bold tracking-wider text-xs mb-2 block">
                    EMAIL ADDRESS
                  </Label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="your@email.com"
                    data-ocid="contact.email.input"
                    className="bg-card border-border text-white placeholder:text-muted-foreground focus:border-red-gym"
                  />
                </div>
                <div>
                  <Label className="text-white font-display font-bold tracking-wider text-xs mb-2 block">
                    MESSAGE
                  </Label>
                  <Textarea
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Tell us how we can help you..."
                    rows={5}
                    data-ocid="contact.message.textarea"
                    className="bg-card border-border text-white placeholder:text-muted-foreground focus:border-red-gym resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isPending}
                  data-ocid="contact.submit_button"
                  className="w-full bg-red-gym hover:bg-red-gym-dark text-white font-display font-bold tracking-widest text-sm py-6"
                >
                  {isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  {isPending ? "SENDING..." : "SEND MESSAGE"}
                </Button>
              </form>
            </motion.div>

            {/* Info + Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Contact Info */}
              <h2 className="font-display text-3xl font-black text-white mb-8">
                GET IN TOUCH
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-card border border-border p-5">
                  <MapPin className="w-6 h-6 text-red-gym mb-3" />
                  <h4 className="font-display text-sm font-bold text-white tracking-wider mb-1">
                    LOCATION
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Hyderabad, Telangana, India
                  </p>
                </div>
                <div className="bg-card border border-border p-5">
                  <Phone className="w-6 h-6 text-red-gym mb-3" />
                  <h4 className="font-display text-sm font-bold text-white tracking-wider mb-1">
                    PHONE
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    +91 98765 43210
                  </p>
                </div>
                <div className="bg-card border border-border p-5">
                  <Mail className="w-6 h-6 text-red-gym mb-3" />
                  <h4 className="font-display text-sm font-bold text-white tracking-wider mb-1">
                    EMAIL
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    info@sculptgym.in
                  </p>
                </div>
                <div className="bg-card border border-border p-5">
                  <Clock className="w-6 h-6 text-red-gym mb-3" />
                  <h4 className="font-display text-sm font-bold text-white tracking-wider mb-1">
                    HOURS
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    24/7 — Always Open
                  </p>
                </div>
              </div>

              {/* Google Map */}
              <div className="border border-border overflow-hidden">
                <div className="bg-card px-4 py-2 border-b border-border">
                  <span className="font-display text-xs font-bold text-red-gym tracking-wider">
                    FIND US ON THE MAP
                  </span>
                </div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.3160893878!2d78.24323448028906!3d17.412281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana%2C%20India!5e0!3m2!1sen!2sin!4v1711000000000!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sculpt Gym Location"
                  data-ocid="contact.map_marker"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

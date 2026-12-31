import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Camera, Phone, Mail, MessageSquare, Navigation, CheckCircle2, AlertCircle } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { useSiteAssets } from "@/hooks/useSiteAssets";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { trackEvent } from "@/lib/analytics";
import { AdminUploadModal } from "./AdminUploadModal";

const projectTypeOptions = [
  "Wedding Photography",
  "Candid Photography",
  "Outdoor Portraits",
  "Maternity & Baby",
  "Events & Reception",
  "Other",
];

export function ContactSection() {
  const { isAdmin } = useAdmin();
  const { assets, updateContactBackground, resetAsset } = useSiteAssets();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ type: "success" | "error"; message: string } | null>(null);

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    message: "",
    projectType: [] as string[],
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback(null);
  };

  const handleCheckboxChange = (type: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      projectType: checked
        ? [...prev.projectType, type]
        : prev.projectType.filter((t) => t !== type),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFeedback({
        type: "error",
        message: "Please fill in your name, email, and message before sending.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const text = `Hi ${BUSINESS_CONFIG.ownerName}, I am ${trimmedName}.\nEmail: ${trimmedEmail}\nLooking for: ${
        formData.projectType.join(", ") || "General Enquiry"
      }\n\nMessage: ${trimmedMessage}`;
      const encodedText = encodeURIComponent(text);
      const whatsappUrl = `${BUSINESS_CONFIG.whatsappHref}?text=${encodedText}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      trackEvent("enquiry_submit", "contact_form");
      setFormData({ name: "", email: "", message: "", projectType: [] });
      setFeedback({
        type: "success",
        message: `Your enquiry is ready in WhatsApp for ${BUSINESS_CONFIG.businessName}.`,
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Unable to open WhatsApp. Please call or email us directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const bgImage = assets.contactBackground || "";

  return (
    <section
      id="contact"
      className={`relative min-h-screen w-full overflow-hidden border-t border-[#AEAEAA]/30 ${
        bgImage ? "bg-[#292929]" : "texture-champagne-watercolor"
      }`}
    >
      {bgImage && (
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url('${bgImage}')` }}
        >
          <div className="absolute inset-0 bg-black/65" />
        </div>
      )}

      {/* Admin Change Background Button */}
      {isAdmin && (
        <div className="absolute top-6 right-6 z-30">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 rounded-full border border-[#AEAEAA]/50 bg-[#FAF9F6]/95 px-4 py-2 text-xs font-semibold text-[#292929] shadow-md backdrop-blur-md transition-all hover:border-[#E85A0C] hover:text-[#E85A0C] hover:scale-105 cursor-pointer"
          >
            <Camera className="h-3.5 w-3.5 text-[#E85A0C]" />
            <span>Admin: {bgImage ? "Change" : "Upload"} Background</span>
          </button>
        </div>
      )}

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-8 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-14">
        {/* Left Column: Amul Photography Verified Contact Info */}
        <div
          className={`flex flex-col justify-center space-y-6 ${
            bgImage ? "text-white" : "text-[#292929]"
          }`}
        >
          <div>
            <span
              className={`text-xs font-semibold uppercase tracking-[0.25em] ${
                bgImage ? "text-[#FF9A00]" : "text-[#E85A0C]"
              }`}
            >
              {BUSINESS_CONFIG.businessName}
            </span>
            <h2
              className={`mt-2 font-serif text-[clamp(2rem,5vw,3.5rem)] leading-tight font-bold ${
                bgImage ? "text-[#FAF9F6]" : "text-[#292929]"
              }`}
            >
              Every Frame, A Forever Memory
            </h2>
            <p className={`mt-2 text-sm ${bgImage ? "text-zinc-200" : "text-[#5C5B57]"}`}>
              Proprietor:{" "}
              <strong className={bgImage ? "text-white" : "text-[#292929]"}>
                {BUSINESS_CONFIG.ownerName}
              </strong>
            </p>
          </div>

          <div className="luxury-card space-y-4 rounded-2xl p-6 text-sm text-[#292929]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-[#AEAEAA]/30 bg-[#FAF9F6] p-3.5 transition-colors hover:border-[#E85A0C]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E85A0C]" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-[#5C5B57]">Call Us</p>
                  <p className="font-semibold text-[#292929] truncate">
                    {BUSINESS_CONFIG.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS_CONFIG.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[#AEAEAA]/30 bg-[#FAF9F6] p-3.5 transition-colors hover:border-[#E85A0C]"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-emerald-600" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-[#5C5B57]">WhatsApp</p>
                  <p className="font-semibold text-[#292929] truncate">
                    {BUSINESS_CONFIG.phoneDisplay}
                  </p>
                </div>
              </a>
            </div>

            <a
              href={BUSINESS_CONFIG.emailHref}
              className="flex items-center gap-3 rounded-xl border border-[#AEAEAA]/30 bg-[#FAF9F6] p-3.5 transition-colors hover:border-[#E85A0C]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#E85A0C]" />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-[#5C5B57]">Email</p>
                <p className="font-semibold text-[#292929] truncate">
                  {BUSINESS_CONFIG.email}
                </p>
              </div>
            </a>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={BUSINESS_CONFIG.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#AEAEAA]/50 bg-white px-4 py-2 text-xs font-semibold text-[#292929] transition-colors hover:border-[#E85A0C] hover:text-[#E85A0C]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5 text-[#E85A0C]"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span>{BUSINESS_CONFIG.instagramHandle}</span>
              </a>

              <a
                href={BUSINESS_CONFIG.googleMapsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#AEAEAA]/50 bg-white px-4 py-2 text-xs font-semibold text-[#292929] transition-colors hover:border-[#E85A0C] hover:text-[#E85A0C]"
              >
                <Navigation className="h-3.5 w-3.5 text-[#E85A0C]" />
                <span>Direct Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Enquiry Form */}
        <div className="luxury-card rounded-3xl p-6 sm:p-8">
          <h3 className="text-2xl font-bold text-[#292929] font-serif">
            Send an Enquiry
          </h3>
          <p className="mt-1 text-sm text-[#5C5B57]">
            Share your event date and photography needs with {BUSINESS_CONFIG.ownerName}.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#292929]">
                  Your name
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="border-[#AEAEAA]/60 bg-white text-[#292929] focus:ring-[#E85A0C] focus:border-[#E85A0C]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#292929]">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="border-[#AEAEAA]/60 bg-white text-[#292929] focus:ring-[#E85A0C] focus:border-[#E85A0C]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-[#292929]">
                Your message
              </Label>
              <Textarea
                id="message"
                name="message"
                className="min-h-[100px] border-[#AEAEAA]/60 bg-white text-[#292929] focus:ring-[#E85A0C] focus:border-[#E85A0C]"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your event, date, and location..."
                required
              />
            </div>

            <div className="space-y-3">
              <p className="text-sm text-[#5C5B57]">I&apos;m looking for...</p>
              <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 md:grid-cols-3">
                {projectTypeOptions.map((option) => (
                  <div key={option} className="flex items-center gap-2">
                    <Checkbox
                      id={option}
                      checked={formData.projectType.includes(option)}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(option, Boolean(checked))
                      }
                      className="border-[#AEAEAA] data-[state=checked]:bg-[#E85A0C] data-[state=checked]:border-[#E85A0C]"
                    />
                    <Label htmlFor={option} className="text-xs font-normal text-[#292929]">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {feedback && (
              <div
                className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-medium ${
                  feedback.type === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={submitting}
              className="texture-orange-suede w-full rounded-full text-white shadow-sm py-3 font-semibold uppercase tracking-wider hover:opacity-95 cursor-pointer"
            >
              {submitting ? "Preparing Enquiry..." : "Send Enquiry via WhatsApp"}
            </Button>
          </form>
        </div>
      </div>

      {/* Admin Upload Modal */}
      <AdminUploadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Change Contact Section Background"
        currentImageUrl={bgImage}
        aspectRatioConstraint="landscape-only"
        onUploadSuccess={(url) => updateContactBackground(url)}
        onResetToDefault={() => resetAsset("contactBackground")}
      />
    </section>
  );
}

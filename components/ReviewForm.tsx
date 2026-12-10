"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Star } from "lucide-react";

const WEB3FORMS_ACCESS_KEY = "aca39f5b-7e3f-4809-a9ab-42b258d95978";
const MAX_REVIEW_WORDS = 100;

interface ReviewFormProps {
  onSubmitted?: () => void;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function ReviewForm({ onSubmitted }: ReviewFormProps) {
  const [fullName, setFullName] = useState("");
  const [websiteLink, setWebsiteLink] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [review, setReview] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const wordCount = countWords(review);
  const overWordLimit = wordCount > MAX_REVIEW_WORDS;
  const activeStars = hoveredRating ?? rating;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    if (!fullName.trim() || fullName.trim().length < 2) {
      setStatus({ type: "error", text: "Please enter your full name." });
      return;
    }

    if (!contactNumber.trim() || contactNumber.trim().length < 6) {
      setStatus({
        type: "error",
        text: "Please enter a valid contact number.",
      });
      return;
    }

    if (rating < 1 || rating > 5) {
      setStatus({
        type: "error",
        text: "Please select a star rating between 1 and 5.",
      });
      return;
    }

    if (wordCount === 0) {
      setStatus({ type: "error", text: "Please write your review." });
      return;
    }

    if (overWordLimit) {
      setStatus({
        type: "error",
        text: `Please keep your review within ${MAX_REVIEW_WORDS} words (currently ${wordCount} words).`,
      });
      return;
    }

    setIsSending(true);

    try {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("subject", `New Client Review (${rating}/5) — ${fullName.trim()}`);
      formData.append("from_name", "Vandan Darji Portfolio Review");
      formData.append("full_name", fullName.trim());
      formData.append("website_link", websiteLink.trim() || "Not provided");
      formData.append("contact_number", contactNumber.trim());
      formData.append("rating", `${rating} / 5 Stars`);
      formData.append("review", review.trim());

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success !== false) {
        setStatus({
          type: "success",
          text: "Thank you — your review has been submitted. I reply to all client messages within one business day.",
        });
        setFullName("");
        setWebsiteLink("");
        setContactNumber("");
        setRating(5);
        setReview("");
        onSubmitted?.();
      } else {
        setStatus({
          type: "error",
          text:
            data.message ||
            "Unable to submit your review right now. Please try again shortly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting your review. Please check your connection and try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="review-full-name"
            className="block text-xs font-bold uppercase tracking-wider text-[#171717]"
          >
            Full Name *
          </label>
          <input
            id="review-full-name"
            name="full_name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-[#E4E4E2] bg-[#F4F4F2] px-4 py-3 text-sm text-[#171717] placeholder:text-[#666666]/70 focus:border-[#70A0F5]"
          />
        </div>

        <div>
          <label
            htmlFor="review-contact-number"
            className="block text-xs font-bold uppercase tracking-wider text-[#171717]"
          >
            Phone or WhatsApp (with country code) *
          </label>
          <input
            id="review-contact-number"
            name="contact_number"
            type="tel"
            required
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="+1 (555) 234-5678"
            className="mt-1.5 w-full rounded-xl border border-[#E4E4E2] bg-[#F4F4F2] px-4 py-3 text-sm text-[#171717] placeholder:text-[#666666]/70 focus:border-[#70A0F5]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="review-website-link"
          className="block text-xs font-bold uppercase tracking-wider text-[#171717]"
        >
          Your Website Link
        </label>
        <input
          id="review-website-link"
          name="website_link"
          type="url"
          value={websiteLink}
          onChange={(e) => setWebsiteLink(e.target.value)}
          placeholder="https://yourcompany.com"
          className="mt-1.5 w-full rounded-xl border border-[#E4E4E2] bg-[#F4F4F2] px-4 py-3 text-sm text-[#171717] placeholder:text-[#666666]/70 focus:border-[#70A0F5]"
        />
      </div>

      {/* Interactive Star Rating */}
      <div>
        <span className="block text-xs font-bold uppercase tracking-wider text-[#171717]">
          Rating *
        </span>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E4E2] bg-[#F4F4F2] px-4 py-3">
          <div
            className="flex items-center gap-1.5"
            role="radiogroup"
            aria-label="Star Rating"
            onMouseLeave={() => setHoveredRating(null)}
          >
            {[1, 2, 3, 4, 5].map((starValue) => {
              const filled = starValue <= activeStars;
              return (
                <button
                  key={starValue}
                  type="button"
                  role="radio"
                  aria-checked={rating === starValue}
                  aria-label={`${starValue} ${starValue === 1 ? "Star" : "Stars"}`}
                  onClick={() => setRating(starValue)}
                  onMouseEnter={() => setHoveredRating(starValue)}
                  className="rounded-md p-1 transition-transform hover:scale-110 focus-visible:outline-2"
                >
                  <Star
                    className={`h-6 w-6 transition-colors ${
                      filled
                        ? "fill-[#FACC15] text-[#EAB308]"
                        : "fill-transparent text-[#A3A3A3]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="rounded-md bg-[#DBEAFE] px-2.5 py-1 text-xs font-bold text-[#1D4ED8]">
            {rating} / 5 Stars
          </span>
        </div>
      </div>

      {/* Review up to 100 Words */}
      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="review-message"
            className="block text-xs font-bold uppercase tracking-wider text-[#171717]"
          >
            Your Review (Max 100 words) *
          </label>
          <span
            className={`text-xs font-semibold ${
              overWordLimit ? "text-red-600" : "text-[#666666]"
            }`}
          >
            {wordCount} / {MAX_REVIEW_WORDS} words
          </span>
        </div>
        <textarea
          id="review-message"
          name="review"
          rows={4}
          required
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Share what we built together, how communication felt, and the outcome..."
          className="mt-1.5 w-full resize-y rounded-xl border border-[#E4E4E2] bg-[#F4F4F2] px-4 py-3 text-sm text-[#171717] placeholder:text-[#666666]/70 focus:border-[#70A0F5]"
        />
      </div>

      {status && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
            status.type === "success"
              ? "border-[#70A0F5] bg-[#DBEAFE]/60 text-[#171717]"
              : "border-red-600 bg-red-50 text-red-800"
          }`}
        >
          {status.type === "success" && (
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
              aria-hidden="true"
            />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSending || overWordLimit}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#70A0F5] px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#5A8DEE] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <span>Submit Review</span>
        )}
      </button>
    </form>
  );
}

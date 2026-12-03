import React, { useEffect, useState } from "react";
import { MessageSquarePlus, Star, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Review } from "../../types";
import StarRating from "./StarRating";
import axios from "axios";

interface ReviewSystemProps {
  projectId: string;
  onReviewsChange?: (reviews: Review[]) => void;
}

const API = "https://websitemy-backend.vercel.app/review";
const HEADERS = { "Content-Type": "application/json", "X-Requested-With": "XMLHttpRequest" };
const VISIBLE_REVIEWS = 4;

const inputClass =
  "w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-white placeholder:text-gray-500 transition-colors focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20";

const ReviewSystem: React.FC<ReviewSystemProps> = ({ projectId, onReviewsChange }) => {
  const { t, i18n } = useTranslation();

  const [newReview, setNewReview] = useState({ author: "", email: "", rating: 5, comment: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<"success" | "error" | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let active = true;
    setReviews([]);
    onReviewsChange?.([]);
    setLoadError(false);
    setSubmissionStatus(null);
    const fetchReviews = async () => {
      try {
        const response = await axios.get<Array<Review & { _id?: string }>>(`${API}/${projectId}`, { headers: HEADERS });
        if (!Array.isArray(response.data)) throw new Error("Invalid reviews response");
        const loadedReviews = response.data.map((review) => ({ ...review, id: review.id || review._id || "" }));
        if (active) {
          setReviews(loadedReviews);
          onReviewsChange?.(loadedReviews);
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
        if (active) setLoadError(true);
      }
    };

    fetchReviews();
    return () => {
      active = false;
    };
  }, [projectId, onReviewsChange]);

  // Close the form with Escape and keep the page from scrolling behind it.
  useEffect(() => {
    if (!formOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFormOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [formOpen]);

  const averageRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await axios.post<Review & { _id?: string }>(
        API,
        {
          name: newReview.author,
          email: newReview.email,
          rating: newReview.rating,
          comment: newReview.comment,
          projectId,
        },
        { headers: HEADERS }
      );
      const savedReview = { ...response.data, id: response.data.id || response.data._id || "" };
      const nextReviews = [...reviews, savedReview];
      setReviews(nextReviews);
      onReviewsChange?.(nextReviews);
      setNewReview({ author: "", email: "", rating: 5, comment: "" });
      setSubmissionStatus("success");
    } catch (error) {
      console.error("Error submitting review:", error);
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openForm = () => {
    setSubmissionStatus(null);
    setFormOpen(true);
  };

  const locale = i18n.language === "ar" ? "ar-SA" : i18n.language === "tr" ? "tr-TR" : "en-US";
  const visible = showAll ? reviews : reviews.slice(0, VISIBLE_REVIEWS);

  return (
    <div>
      {loadError ? (
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5">
          <p role="alert" className="text-base text-rose-300">
            {t("reviewSystem.loadError")}
          </p>
          <button
            type="button"
            onClick={openForm}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-5 font-semibold text-white transition-colors hover:border-cyan-500/50"
          >
            <MessageSquarePlus className="h-5 w-5 text-cyan-400" />
            {t("reviewSystem.addReviewTitle")}
          </button>
        </div>
      ) : reviews.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-6 py-10 text-center">
          <div className="flex gap-1 text-gray-600" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-6 w-6" />
            ))}
          </div>
          <p className="max-w-sm text-base text-[var(--pd-muted)]">{t("reviewSystem.comments.noReviews")}</p>
          <button
            type="button"
            onClick={openForm}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-5 font-semibold text-white transition-colors hover:border-cyan-500/50"
          >
            <MessageSquarePlus className="h-5 w-5 text-cyan-400" />
            {t("reviewSystem.addReviewTitle")}
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--pd-line)] bg-[var(--pd-raise)] p-6">
            <div className="flex items-center gap-4">
              <span className="text-4xl font-extrabold tabular-nums text-white">{averageRating.toFixed(1)}</span>
              <div className="flex flex-col gap-1">
                <StarRating rating={averageRating} />
                <span className="text-sm text-[var(--pd-muted)]">
                  {reviews.length} {t("reviewSystem.reviewsCount")}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={openForm}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--pd-line-strong)] bg-[var(--pd-raise)] px-5 font-semibold text-white transition-colors hover:border-cyan-500/50"
            >
              <MessageSquarePlus className="h-5 w-5 text-cyan-400" />
              {t("reviewSystem.addReviewTitle")}
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visible.map((review) => (
              <article key={review.id} className="flex flex-col gap-3 rounded-2xl border border-[var(--pd-line)] bg-[var(--pd-raise)] p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 font-bold text-white">
                      {review.name.trim().charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <h4 className="truncate font-semibold text-white">{review.name}</h4>
                      <p className="text-sm text-gray-500">{new Date(review.createdAt).toLocaleDateString(locale)}</p>
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
                <p className="leading-relaxed text-gray-300">{review.comment}</p>
              </article>
            ))}
          </div>
          {reviews.length > VISIBLE_REVIEWS && (
            <button type="button" onClick={() => setShowAll((v) => !v)} className="self-start font-semibold text-cyan-400 hover:text-cyan-300">
              {showAll ? t("projectDetail.showLess") : t("projectDetail.showAllReviews", { count: reviews.length })}
            </button>
          )}
        </div>
      )}

      {formOpen && (
        <div
          className="fixed inset-0 z-[10000] flex items-end justify-center bg-black/70 backdrop-blur-sm md:items-center md:p-6"
          onClick={(e) => e.target === e.currentTarget && setFormOpen(false)}
        >
          <form
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-form-title"
            onSubmit={handleSubmit}
            className="flex max-h-[92vh] w-full max-w-lg flex-col gap-5 overflow-y-auto rounded-t-3xl border border-[var(--pd-line)] bg-[#141D33] p-6 pb-[max(24px,env(safe-area-inset-bottom))] md:rounded-3xl"
          >
            <div className="mx-auto h-1 w-10 rounded-full bg-white/15 md:hidden" aria-hidden="true" />
            <div className="flex items-center justify-between gap-4">
              <h3 id="review-form-title" className="text-xl font-bold text-white">
                {t("reviewSystem.addReviewTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label={t("projectDetail.close")}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-300 hover:bg-white/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-gray-300">
                {t("reviewSystem.form.rating")} {t("reviewSystem.form.required")}
              </span>
              <StarRating rating={newReview.rating} interactive={true} onRatingChange={(rating) => setNewReview({ ...newReview, rating })} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-gray-300">
                {t("reviewSystem.form.name")} {t("reviewSystem.form.required")}
                <input
                  type="text"
                  value={newReview.author}
                  onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                  required
                  className={inputClass}
                  placeholder={t("reviewSystem.form.namePlaceholder")}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-gray-300">
                {t("reviewSystem.form.email")} {t("reviewSystem.form.required")}
                <input
                  type="email"
                  dir="ltr"
                  value={newReview.email}
                  onChange={(e) => setNewReview({ ...newReview, email: e.target.value })}
                  required
                  className={inputClass}
                  placeholder={t("reviewSystem.form.emailPlaceholder")}
                />
              </label>
            </div>

            <label className="flex flex-col gap-2 text-sm font-medium text-gray-300">
              {t("reviewSystem.form.comment")} {t("reviewSystem.form.required")}
              <textarea
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                required
                rows={4}
                className={`${inputClass} resize-none`}
                placeholder={t("reviewSystem.form.commentPlaceholder")}
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="h-12 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 font-semibold text-white transition-all hover:from-cyan-600 hover:to-purple-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? t("reviewSystem.form.submitting") : t("reviewSystem.form.submitButton")}
            </button>
            {submissionStatus && (
              <p
                role={submissionStatus === "error" ? "alert" : "status"}
                className={`text-center text-base ${submissionStatus === "error" ? "text-rose-300" : "text-green-300"}`}
              >
                {t(submissionStatus === "error" ? "reviewSystem.submitError" : "reviewSystem.submitSuccess")}
              </p>
            )}
          </form>
        </div>
      )}
    </div>
  );
};

export default ReviewSystem;

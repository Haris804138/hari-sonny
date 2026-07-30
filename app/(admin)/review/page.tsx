"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, MessageSquare, RefreshCw, Search, Star, ArrowUpDown } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

type ReviewStatus = "Approved" | "Pending" | "Rejected";
type SortBy = "date" | "rating" | "status";

type Review = {
  id: number;
  customer: string;
  product: string;
  rating: number;
  status: ReviewStatus;
  date: string;
  timestamp: number;
  comment: string;
};

const reviewSeed: Review[] = [
  {
    id: 1,
    customer: "Ava Martinez",
    product: "Aurora Lamp",
    rating: 5,
    status: "Approved",
    date: "2h ago",
    timestamp: Date.now() - 2 * 60 * 60 * 1000,
    comment: "Beautiful finish and the setup was effortless."
  },
  {
    id: 2,
    customer: "Daniel Kim",
    product: "Studio Desk",
    rating: 4,
    status: "Pending",
    date: "Yesterday",
    timestamp: Date.now() - 24 * 60 * 60 * 1000,
    comment: "Solid build. I would love faster delivery options."
  },
  {
    id: 3,
    customer: "Mina Patel",
    product: "Cloud Chair",
    rating: 2,
    status: "Rejected",
    date: "3 days ago",
    timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000,
    comment: "The packaging arrived damaged and the support reply was slow."
  },
  {
    id: 4,
    customer: "Leah Thomas",
    product: "Nova Headphones",
    rating: 5,
    status: "Approved",
    date: "4 days ago",
    timestamp: Date.now() - 4 * 24 * 60 * 60 * 1000,
    comment: "Exceptional sound and comfort for long sessions."
  },
  {
    id: 5,
    customer: "Chris Ortega",
    product: "Lumen Speaker",
    rating: 3,
    status: "Pending",
    date: "5 days ago",
    timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000,
    comment: "Good audio but the app setup felt inconsistent."
  },
  {
    id: 6,
    customer: "Noah Brooks",
    product: "Atlas Backpack",
    rating: 1,
    status: "Rejected",
    date: "1 week ago",
    timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000,
    comment: "The zipper broke after the first use."
  },
];

const itemsPerPage = 5;

export default function ReviewPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [sortBy, setSortBy] = useState<SortBy>("date");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadReviews = async () => {
    setLoading(true);
    setError(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setReviews(reviewSeed);
      setSelectedReview(reviewSeed[0] ?? null);
      setCurrentPage(1);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadReviews();
  }, []);

  const filteredReviews = useMemo(() => {
    const filtered = reviews.filter((review) => {
      const matchesSearch =
        review.customer.toLowerCase().includes(search.toLowerCase()) ||
        review.product.toLowerCase().includes(search.toLowerCase()) ||
        review.comment.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || review.status === statusFilter;
      const matchesRating = ratingFilter === "all" || review.rating === Number(ratingFilter);
      return matchesSearch && matchesStatus && matchesRating;
    });

    // Sort filtered reviews
    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === "date") {
        comparison = a.timestamp - b.timestamp;
      } else if (sortBy === "rating") {
        comparison = a.rating - b.rating;
      } else if (sortBy === "status") {
        comparison = a.status.localeCompare(b.status);
      }
      
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [reviews, search, statusFilter, ratingFilter, sortBy, sortDirection]);

  useEffect(() => {
    if (filteredReviews.length === 0) {
      setSelectedReview(null);
      return;
    }

    if (!selectedReview || !filteredReviews.some((review) => review.id === selectedReview.id)) {
      setSelectedReview(filteredReviews[0]);
    }
  }, [filteredReviews, selectedReview]);

  const totalPages = Math.max(1, Math.ceil(filteredReviews.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pagedReviews = filteredReviews.slice(startIndex, startIndex + itemsPerPage);

  const statusStyles: Record<ReviewStatus, string> = {
    Approved: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Rejected: "bg-rose-50 text-rose-700",
  };

  const updateReviewStatus = (id: number, nextStatus: ReviewStatus) => {
    setReviews((current) => current.map((review) => (review.id === id ? { ...review, status: nextStatus } : review)));
  };

  const handleSort = (field: SortBy) => {
    if (field === sortBy) {
      setSortDirection((value) => (value === "asc" ? "desc" : "asc"));
      return;
    }

    setSortBy(field);
    setSortDirection("desc");
  };

  return (
    <div className="space-y-5 dark:text-slate-100">
      <PageHeader
        title="Reviews"
        description="Review recent customer feedback, keep quality high, and manage moderation status smoothly."
        action={
          <button
            onClick={() => void loadReviews()}
            className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-white px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-[#F5F8FC] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.7fr_0.95fr]">
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm">
              <p className="text-sm text-[#697586]">Total reviews</p>
              <p className="mt-2 text-2xl font-semibold text-[#161A21]">{reviews.length}</p>
            </div>
            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm">
              <p className="text-sm text-[#697586]">Pending review</p>
              <p className="mt-2 text-2xl font-semibold text-[#161A21]">{reviews.filter((review) => review.status === "Pending").length}</p>
            </div>
            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm">
              <p className="text-sm text-[#697586]">Average rating</p>
              <p className="mt-2 text-2xl font-semibold text-[#161A21]">{reviews.length > 0 ? (reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length).toFixed(1) : "0.0"}</p>
            </div>
          </div>

            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697586] dark:text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search reviews"
                  className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] py-2.5 pl-10 pr-3 text-sm outline-none ring-0 focus:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                  <ArrowUpDown className="h-4 w-4" />
                  <select
                    value={sortBy}
                    onChange={(event) => {
                      handleSort(event.target.value as SortBy);
                      setCurrentPage(1);
                    }}
                    className="bg-transparent outline-none"
                  >
                    <option value="date">Sort by date</option>
                    <option value="rating">Sort by rating</option>
                    <option value="status">Sort by status</option>
                  </select>
                </label>

                <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586]">
                  <MessageSquare className="h-4 w-4" />
                  <select
                    value={statusFilter}
                    onChange={(event) => {
                      setStatusFilter(event.target.value);
                      setCurrentPage(1);
                    }}
                    className="bg-transparent outline-none"
                  >
                    <option value="all">All status</option>
                    <option value="Approved">Approved</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </label>

                <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586]">
                  <Star className="h-4 w-4" />
                  <select
                    value={ratingFilter}
                    onChange={(event) => {
                      setRatingFilter(event.target.value);
                      setCurrentPage(1);
                    }}
                    className="bg-transparent outline-none"
                  >
                    <option value="all">All ratings</option>
                    <option value="5">5 stars</option>
                    <option value="4">4 stars</option>
                    <option value="3">3 stars</option>
                    <option value="2">2 stars</option>
                    <option value="1">1 star</option>
                  </select>
                </label>
              </div>
            </div>

            {loading ? (
              <div className="mt-4 space-y-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="flex items-center gap-3 rounded-xl border border-[#D9E2EC] p-3 animate-pulse dark:border-slate-700">
                    <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-slate-700" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 w-24 rounded bg-gray-200 dark:bg-slate-700" />
                      <div className="h-3 w-40 rounded bg-gray-200 dark:bg-slate-700" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
                <p className="font-medium text-rose-700">We could not load reviews right now.</p>
                <p className="mt-1 text-sm text-rose-600">Please try again in a moment.</p>
                <button
                  onClick={() => void loadReviews()}
                  className="mt-4 rounded-lg bg-rose-600 px-3 py-2 text-sm font-medium text-white"
                >
                  Retry
                </button>
              </div>
            ) : filteredReviews.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-[#D9E2EC] bg-[#F7FAFD] p-8 text-center">
                <p className="font-medium text-[#161A21]">No reviews match these filters.</p>
                <p className="mt-1 text-sm text-[#697586]">Adjust the search or visibility filters to see more feedback.</p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {pagedReviews.map((review) => (
                  <button
                    key={review.id}
                    onClick={() => setSelectedReview(review)}
                    className={`flex w-full flex-col gap-3 rounded-2xl border p-4 text-left transition ${selectedReview?.id === review.id ? "border-[#3C87E9] bg-[#F5F9FF] dark:border-slate-700 dark:bg-slate-800" : "border-[#D9E2EC] bg-white hover:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-900 dark:hover:border-[#3C87E9]"}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-[#161A21] dark:text-slate-100">{review.customer}</p>
                          <span className="text-sm text-[#697586] dark:text-slate-400">• {review.date}</span>
                        </div>
                        <p className="mt-1 text-sm text-[#697586] dark:text-slate-400">{review.product}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[review.status]}`}>
                        {review.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star key={index} className={`h-4 w-4 ${index < review.rating ? "fill-current" : "text-[#D9E2EC]"}`} />
                        ))}
                      </div>
                      <span className="text-sm text-[#697586] dark:text-slate-400">{review.comment}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {!loading && !error && filteredReviews.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3">
                <p className="text-sm text-[#697586]">
                  Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredReviews.length)} of {filteredReviews.length} reviews
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    disabled={currentPage === 1}
                    className="rounded-lg border border-[#D9E2EC] p-2 text-[#161A21] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                    disabled={currentPage === totalPages}
                    className="rounded-lg border border-[#D9E2EC] p-2 text-[#161A21] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#697586]">Review overview</p>
              <h2 className="text-lg font-semibold text-[#161A21] dark:text-slate-100">{selectedReview?.product ?? "No selection"}</h2>
            </div>
            <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
              <MessageSquare className="h-5 w-5" />
            </div>
          </div>

          {selectedReview ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl bg-[#F7FAFD] p-4 dark:bg-slate-800">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className={`h-4 w-4 ${index < selectedReview.rating ? "fill-current" : "text-[#D9EEC]"}`} />
                  ))}
                  <span className="ml-2 text-sm font-medium text-[#161A21]">{selectedReview.rating}.0</span>
                </div>
                <p className="mt-3 text-sm text-[#697586] dark:text-slate-400">{selectedReview.comment}</p>
              </div>

                <div className="space-y-3 text-sm text-[#697586] dark:text-slate-400">
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2">
                  <span>Customer</span>
                  <span className="font-medium text-[#161A21] dark:text-slate-100">{selectedReview.customer}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2">
                  <span>Product</span>
                  <span className="font-medium text-[#161A21] dark:text-slate-100">{selectedReview.product}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2">
                  <span>Submitted</span>
                  <span className="font-medium text-[#161A21] dark:text-slate-100">{selectedReview.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Status</span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[selectedReview.status]}`}>
                    {selectedReview.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => updateReviewStatus(selectedReview.id, "Approved")}
                  disabled={selectedReview.status === "Approved"}
                  className="flex-1 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-60 disabled:cursor-not-allowed transition hover:bg-emerald-700"
                >
                  Approve
                </button>
                <button
                  onClick={() => updateReviewStatus(selectedReview.id, "Rejected")}
                  disabled={selectedReview.status === "Rejected"}
                  className="flex-1 rounded-lg border border-[#D9E2EC] px-3 py-2 text-sm font-medium text-[#161A21] disabled:opacity-60 disabled:cursor-not-allowed transition hover:bg-[#F5F8FC] dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  Reject
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-[#D9E2EC] bg-[#F7FAFD] p-6 text-center text-sm text-[#697586]">
              Select a review to inspect the details and take action.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

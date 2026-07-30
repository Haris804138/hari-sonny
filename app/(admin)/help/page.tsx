"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, CircleHelp, LifeBuoy, Mail, RefreshCw, Search, ShieldCheck, Sparkles } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

type HelpCategory = {
  id: string;
  title: string;
  description: string;
  icon: typeof BookOpen;
  articles: number;
};

type HelpArticle = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

const helpCategories: HelpCategory[] = [
  {
    id: "products",
    title: "Products",
    description: "Inventory updates, listing quality, and product publishing.",
    icon: BookOpen,
    articles: 8,
  },
  {
    id: "orders",
    title: "Orders",
    description: "Shipping workflows, order edits, and fulfillment follow-up.",
    icon: CircleHelp,
    articles: 6,
  },
  {
    id: "accounts",
    title: "Accounts",
    description: "Access control, admin permissions, and profile management.",
    icon: ShieldCheck,
    articles: 5,
  },
  {
    id: "support",
    title: "Support",
    description: "Escalations, billing questions, and platform feedback.",
    icon: LifeBuoy,
    articles: 4,
  },
];

const helpArticlesSeed: HelpArticle[] = [
  {
    id: "1",
    category: "products",
    question: "How do I publish a new product with the correct visibility settings?",
    answer:
      "Open Products, review the status, SKU, inventory level, and publishing date, then save and preview the listing before it goes live.",
  },
  {
    id: "2",
    category: "orders",
    question: "Can I edit an order after it has been confirmed?",
    answer:
      "Yes. You can update shipping notes, address details, and fulfillment flags from the order details page before the order reaches the final delivery stage.",
  },
  {
    id: "3",
    category: "accounts",
    question: "How do I change access for a teammate?",
    answer:
      "Go to Manage User and update the role or permission set. Changes take effect immediately and can be reviewed before you save them.",
  },
  {
    id: "4",
    category: "support",
    question: "What should I do if a customer reports a payment issue?",
    answer:
      "Flag the order, verify the transaction record, and open a support ticket with the order ID and customer email so the finance team can resolve it faster.",
  },
  {
    id: "5",
    category: "products",
    question: "How can I bulk update pricing and stock?",
    answer:
      "Use the bulk import flow from the Products page to upload a CSV or spreadsheet and map the columns before applying the changes.",
  },
  {
    id: "6",
    category: "orders",
    question: "Where can I see pending returns and exceptions?",
    answer:
      "Use the Orders workspace to filter by status and review the exception queue. Pending returns are grouped so you can resolve them without losing visibility.",
  },
];

export default function HelpPage() {
  const [categories, setCategories] = useState<HelpCategory[]>([]);
  const [articles, setArticles] = useState<HelpArticle[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadHelpResources = async () => {
    setLoading(true);
    setError(false);
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setCategories(helpCategories);
      setArticles(helpArticlesSeed);
      setActiveCategory("all");
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadHelpResources();
  }, []);

  const filteredArticles = useMemo(() => {
    const query = search.toLowerCase();
    return articles.filter((article) => {
      const categoryMatches = activeCategory === "all" || article.category === activeCategory;
      const matchesSearch = article.question.toLowerCase().includes(query) || article.answer.toLowerCase().includes(query);
      return categoryMatches && matchesSearch;
    });
  }, [activeCategory, articles, search]);

  return (
    <div className="space-y-5 dark:bg-slate-950 dark:text-slate-100">
      <PageHeader
        title="Help"
        description="Find answers fast, browse common guidance, and reach support when you need a hand."
        action={
          <button
            onClick={() => void loadHelpResources()}
            className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-white px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-[#F5F8FC] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697586] dark:text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search help articles"
                className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] py-2.5 pl-10 pr-3 text-sm outline-none ring-0 focus:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory("all")}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                  activeCategory === "all" ? "bg-[#3C87E9] text-white" : "bg-[#F7FAFD] text-[#697586] hover:bg-[#EAF4FF]"
                }`}
              >
                All topics
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    activeCategory === category.id ? "bg-[#3C87E9] text-white" : "bg-[#F7FAFD] text-[#697586] hover:bg-[#EAF4FF]"
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-2xl border p-4 text-left shadow-sm transition ${
                    activeCategory === category.id ? "border-[#3C87E9] bg-[#F5F9FF]" : "border-[#D9E2EC] bg-white hover:border-[#3C87E9]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#EAF4FF] p-2.5 text-[#3C87E9] dark:bg-slate-800 dark:text-slate-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#161A21] dark:text-slate-100">{category.title}</p>
                      <p className="text-sm text-[#697586] dark:text-slate-400">{category.articles} articles</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#697586] dark:text-slate-400">{category.description}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#697586]">Frequently asked questions</p>
                <h2 className="text-lg font-semibold text-[#161A21]">Recommended answers</h2>
              </div>
              <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>

            {loading ? (
              <div className="mt-4 space-y-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="animate-pulse rounded-xl border border-[#D9E2EC] p-4 dark:border-slate-700 dark:bg-slate-800">
                    <div className="h-3 w-32 rounded bg-gray-200 dark:bg-slate-700" />
                    <div className="mt-3 h-3 w-full rounded bg-gray-200 dark:bg-slate-700" />
                    <div className="mt-2 h-3 w-4/5 rounded bg-gray-200 dark:bg-slate-700" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center dark:bg-rose-900">
                <p className="font-medium text-rose-700">We could not load help articles right now.</p>
                <p className="mt-1 text-sm text-rose-600">Please try again in a moment.</p>
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-[#D9E2EC] bg-[#F7FAFD] p-6 text-center text-sm text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                No articles matched your search. Try a broader keyword or switch topics.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {filteredArticles.map((article) => (
                  <div key={article.id} className="rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-4 dark:border-slate-700 dark:bg-slate-800">
                    <p className="font-semibold text-[#161A21] dark:text-slate-100">{article.question}</p>
                    <p className="mt-2 text-sm leading-6 text-[#697586] dark:text-slate-400">{article.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9] dark:bg-slate-800 dark:text-slate-200">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-[#161A21] dark:text-slate-100">Contact support</p>
                <p className="text-sm text-[#697586] dark:text-slate-400">Need a faster response?</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#697586] dark:text-slate-400">
              Reach the operations team directly for urgent issues, account access questions, or merchant escalations.
            </p>
            <a href="mailto:support@sonnyadmin.com" className="mt-4 inline-flex items-center rounded-lg bg-[#3C87E9] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#2d72c7]">
              Email support team
            </a>
          </div>

          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-medium text-[#697586]">Support snapshot</p>
            <div className="mt-4 space-y-3 text-sm text-[#697586]">
              <div className="flex items-center justify-between rounded-xl bg-[#F7FAFD] p-3 dark:bg-slate-800">
                <span>Average response</span>
                <span className="font-semibold text-[#161A21] dark:text-slate-100">Under 2 hrs</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#F7FAFD] p-3 dark:bg-slate-800">
                <span>Priority queue</span>
                <span className="font-semibold text-[#161A21] dark:text-slate-100">24/7 live</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#F7FAFD] p-3 dark:bg-slate-800">
                <span>Escalation path</span>
                <span className="font-semibold text-[#161A21] dark:text-slate-100">Tier-2 team</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

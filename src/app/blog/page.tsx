import Link from "next/link";

const posts = [
  {
    slug: "netsuite-shopify-integration-guide",
    tag: "Integration",
    title: "The complete guide to NetSuite–Shopify integration in 2024",
    excerpt:
      "Connecting NetSuite to Shopify sounds simple. In practice, there are dozens of design decisions that determine whether your integration holds up at scale or becomes a maintenance nightmare. Here's what we've learned.",
    date: "12 Nov 2024",
    readTime: "8 min read",
  },
  {
    slug: "netsuite-post-go-live-mistakes",
    tag: "Best Practice",
    title: "The 5 most common mistakes businesses make after NetSuite go-live",
    excerpt:
      "Go-live is the beginning, not the end. The decisions made in the first six months after implementation set the trajectory for how well NetSuite serves your business long-term.",
    date: "5 Oct 2024",
    readTime: "6 min read",
  },
  {
    slug: "netsuite-saved-searches-reporting",
    tag: "Tips & Tricks",
    title: "Saved searches vs. SuiteAnalytics: choosing the right reporting tool",
    excerpt:
      "NetSuite has multiple reporting mechanisms and knowing which to use for which job will save you hours. This guide breaks down when to use saved searches, SuiteAnalytics Workbooks, and financial reports.",
    date: "22 Sep 2024",
    readTime: "5 min read",
  },
  {
    slug: "netsuite-suiteflow-guide",
    tag: "SuiteFlow",
    title: "SuiteFlow workflows: a practical guide for functional consultants",
    excerpt:
      "SuiteFlow is one of NetSuite's most powerful tools and one of the most underused. Here's how to approach workflow design to build automations that are reliable, maintainable, and actually do what you expect.",
    date: "8 Sep 2024",
    readTime: "10 min read",
  },
  {
    slug: "netsuite-multi-subsidiary",
    tag: "Configuration",
    title: "Setting up multi-subsidiary NetSuite: what no one tells you",
    excerpt:
      "Multi-subsidiary is a powerful capability but it adds significant complexity to your configuration. Here are the architectural decisions you need to make early — and the ones that are hard to reverse.",
    date: "15 Aug 2024",
    readTime: "7 min read",
  },
  {
    slug: "netsuite-user-adoption",
    tag: "Training",
    title: "Why NetSuite adoption fails — and how to fix it",
    excerpt:
      "Most failed ERP implementations aren't technical failures. They're adoption failures. Here's a practical framework for getting your team to actually use the system you've invested in.",
    date: "1 Aug 2024",
    readTime: "6 min read",
  },
];

const tags = ["All", "Integration", "Best Practice", "Configuration", "SuiteFlow", "Tips & Tricks", "Training"];

export default function BlogPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy-900 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
            NS Blog
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight">
            NetSuite insights from the field
          </h1>
          <p className="text-white/60 text-xl max-w-2xl">
            Practical guidance from consultants who spend their days inside NetSuite — not writing theoretical frameworks about it.
          </p>
        </div>
      </section>

      {/* Filter tags */}
      <section className="bg-white border-b border-gray-100 sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {tags.map((tag) => (
              <button
                key={tag}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  tag === "All"
                    ? "bg-navy-900 text-white"
                    : "bg-gray-100 text-navy-700/60 hover:bg-gray-200"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block rounded-2xl border border-gray-100 overflow-hidden hover:border-gold-500/30 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300"
              >
                <div className="bg-navy-900/5 h-40 flex items-center justify-center border-b border-gray-100 group-hover:bg-navy-900/10 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-gold-500/10 text-gold-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                      {post.tag}
                    </span>
                    <span className="text-navy-900/30 text-xs">{post.readTime}</span>
                  </div>
                  <h3 className="text-navy-900 font-bold text-base leading-snug mb-3 group-hover:text-gold-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-navy-700/55 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <div className="mt-4 pt-4 border-t border-gray-50 text-navy-900/40 text-xs">
                    {post.date}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gray-50 py-20 border-t border-gray-100">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-navy-900 mb-3">Get new posts in your inbox</h2>
          <p className="text-navy-700/60 mb-7">
            Practical NetSuite insights, roughly monthly. No filler.
          </p>
          <form className="flex gap-3">
            <input
              type="email"
              placeholder="you@yourcompany.com"
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500"
            />
            <button
              type="submit"
              className="bg-navy-900 hover:bg-navy-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm flex-shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

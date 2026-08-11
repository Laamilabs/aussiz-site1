import Link from "next/link";

export const metadata = {
  title: "News & Updates — Aussiz Education",
  description: "Latest news, announcements, and updates from Aussiz Education & Training Ltd in Eldoret, Kenya.",
};

const newsItems = [
  {
    slug: "ielts-test-dates-2026",
    date: "2026-07-15",
    title: "IELTS Test Dates Announced for August — September 2026",
    excerpt: "The British Council has released the upcoming test dates for our Eldoret venue. Registration is now open for both Academic and General Training modules.",
    category: "Announcement",
    color: "bg-harvest-orange text-white",
  },
  {
    slug: "pte-online-testing",
    date: "2026-06-28",
    title: "PTE Academic Now Available for Online Testing",
    excerpt: "Students can now take the PTE Academic exam from home through our supported remote proctoring programme. Contact us to learn more.",
    category: "Update",
    color: "bg-baltic-blue text-white",
  },
  {
    slug: "german-a2-enrollment",
    date: "2026-06-10",
    title: "German A2 Cohort Starting Next Month — Limited Seats",
    excerpt: "Our next German A2 cohort begins in August 2026. Enrollment is now open with early-bird discounts available for the first 10 registrants.",
    category: "Enrollment",
    color: "bg-ochre text-white",
  },
  {
    slug: "student-success-june",
    date: "2026-05-22",
    title: "Congratulations to Our June 2026 Batch — 92% Pass Rate",
    excerpt: "We are proud to announce that 92% of our June 2026 cohort achieved their target bands in IELTS and PTE. Read more about their achievements.",
    category: "Success",
    color: "bg-green-600 text-white",
  },
  {
    slug: "partnership-moe",
    date: "2026-05-01",
    title: "Aussiz Recognised as a Registered Training Provider by the Ministry of Education",
    excerpt: "Aussiz Education has been officially registered as an approved training provider, reinforcing our commitment to quality education standards.",
    category: "News",
    color: "bg-baltic-blue text-white",
  },
];

export default function NewsPage() {
  return (
    <div>
      <section className="bg-baltic-blue text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            News &amp; Updates
          </h1>
          <p className="text-lg text-blue-100">
            Stay informed with the latest announcements, course updates, and
            student success stories from Aussiz Education.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-8">
            {newsItems.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="block bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                  <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full w-fit ${item.color}`}>
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-500">{item.date}</span>
                </div>
                <h2 className="text-xl font-semibold text-baltic-blue mb-2">
                  {item.title}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
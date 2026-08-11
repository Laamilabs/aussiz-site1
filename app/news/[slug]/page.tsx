import Link from "next/link";

export const metadata = {
  title: "News Article — Aussiz Education",
  description: "Read the latest news and updates from Aussiz Education & Training Ltd.",
};

const articles: Record<
  string,
  { date: string; title: string; category: string; color: string; body: string[] }
> = {
  "ielts-test-dates-2026": {
    date: "2026-07-15",
    title: "IELTS Test Dates Announced for August — September 2026",
    category: "Announcement",
    color: "bg-harvest-orange text-white",
    body: [
      "We are pleased to announce the available IELTS test dates for the August and September 2026 sessions at our Eldoret venue.",
      "Both Academic and General Training modules will be offered. Test dates are filling up quickly, so we encourage early registration.",
      "To register, visit our booking page or contact us directly. Walk-ins are not accepted; pre-registration is mandatory.",
      "For any questions regarding test format, preparation courses, or requirements, our team is available to assist you.",
    ],
  },
  "pte-online-testing": {
    date: "2026-06-28",
    title: "PTE Academic Now Available for Online Testing",
    category: "Update",
    color: "bg-baltic-blue text-white",
    body: [
      "We are excited to announce that PTE Academic is now available for online testing through our supported remote proctoring programme.",
      "This means you can take the exam from the comfort of your home, provided you meet the technical and environment requirements.",
      "Our PTE preparation courses include specific modules for online test familiarity, including screen navigation and voice recording practice.",
      "Contact us today to check your eligibility and book a slot.",
    ],
  },
  "german-a2-enrollment": {
    date: "2026-06-10",
    title: "German A2 Cohort Starting Next Month — Limited Seats",
    category: "Enrollment",
    color: "bg-ochre text-white",
    body: [
      "Our German A2 cohort begins in August 2026 with a limited capacity of 15 students to ensure personalised attention.",
      "The course runs for 12 weeks, covering grammar, vocabulary, listening, speaking, reading, and writing at the elementary level.",
      "Early-bird registration by July 31st comes with a 10% discount. Visit our contact page or call us to secure your seat.",
    ],
  },
  "student-success-june": {
    date: "2026-05-22",
    title: "Congratulations to Our June 2026 Batch — 92% Pass Rate",
    category: "Success",
    color: "bg-green-600 text-white",
    body: [
      "We are thrilled to share that our June 2026 cohort achieved a remarkable 92% pass rate across IELTS and PTE assessments.",
      "Several students exceeded their target bands, with notable performances in Speaking and Writing sections.",
      "We extend our heartfelt congratulations to all our students and thank our trainers for their dedication and support.",
      "Stay tuned for more success stories and upcoming cohort announcements.",
    ],
  },
  "partnership-moe": {
    date: "2026-05-01",
    title: "Aussiz Recognised as a Registered Training Provider by the Ministry of Education",
    category: "News",
    color: "bg-baltic-blue text-white",
    body: [
      "Aussiz Education & Training Ltd has been officially registered as an approved training provider by the relevant authorities.",
      "This recognition reinforces our commitment to maintaining the highest standards in language education and exam preparation.",
      "Students can now pursue funded or subsidised training programmes through accredited channels.",
      "We look forward to continuing our mission of making quality language education accessible to all.",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles[slug];

  if (!article) {
    return (
      <div className="py-20 px-4 text-center">
        <h1 className="text-3xl font-bold text-baltic-blue mb-4">
          Article Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          The article you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/news"
          className="inline-block bg-harvest-orange hover:bg-ochre text-white font-semibold px-6 py-3 rounded-full transition-colors"
        >
          Back to News
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-baltic-blue text-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/news"
            className="text-blue-200 hover:text-white text-sm mb-4 inline-block"
          >
            &larr; Back to News
          </Link>
          <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${article.color} mb-4`}>
            {article.category}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            {article.title}
          </h1>
          <p className="text-blue-200 text-sm">{article.date}</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <article className="max-w-3xl mx-auto">
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            {article.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
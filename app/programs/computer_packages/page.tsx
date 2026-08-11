import Hero from "../../components/Hero";
import CourseCard from "../../components/CourseCard";

export const metadata = {
  title: "Computer Packages — Aussiz Education",
  description:
    "Computer training and digital skills packages at Aussiz Education & Training Ltd in Eldoret, Kenya.",
};

const courses = [
  {
    title: "Computer Basics",
    description:
      "Learn computer fundamentals, Windows navigation, file management, keyboard skills, and basic digital literacy.",
    image: "/office.jpg",
    category: "Computer Packages",
    level: "Beginner",
    duration: "2 Weeks",
    award: "Certificate",
    href: "/contact",
  },
  {
    title: "Microsoft Office Suite",
    description:
      "Gain practical skills in Microsoft Word, Excel, PowerPoint, Outlook, and Publisher for office productivity.",
    image: "/office.jpg",
    category: "Computer Packages",
    level: "Beginner - Intermediate",
    duration: "4 Weeks",
    award: "Certificate",
    href: "/contact",
  },
  {
    title: "Internet & Email",
    description:
      "Master web browsing, online research, email communication, cloud storage, and safe internet practices.",
    image: "/office.jpg",
    category: "Digital Skills",
    level: "Beginner",
    duration: "1 Week",
    award: "Certificate",
    href: "/contact",
  },
  {
    title: "Microsoft Excel",
    description:
      "Develop spreadsheet skills including formulas, functions, charts, data analysis, and reporting.",
    image: "/office.jpg",
    category: "Microsoft Office",
    level: "Intermediate",
    duration: "2 Weeks",
    award: "Certificate",
    href: "/contact",
  },
  {
    title: "Graphic Design Basics",
    description:
      "Create professional posters, flyers, presentations, and social media graphics using Canva and design principles.",
    image: "/office.jpg",
    category: "Creative Design",
    level: "Beginner",
    duration: "2 Weeks",
    award: "Certificate",
    href: "/contact",
  },
  {
    title: "Digital Safety & Cyber Awareness",
    description:
      "Understand online security, password management, phishing prevention, malware protection, and digital privacy.",
    image: "/office.jpg",
    category: "Cyber Security",
    level: "Beginner",
    duration: "1 Week",
    award: "Certificate",
    href: "/contact",
  },
];

export default function ComputerPackagesPage() {
  return (
    <>
      <Hero
        title="Computer Packages"
        subtitle="Build practical digital skills through hands-on computer training designed for students, professionals, job seekers, and businesses."
        backgroundImage="/office.jpg"
        ctaPrimary={{
          label: "Enroll Now",
          href: "/contact",
        }}
        ctaSecondary={{
          label: "Talk to Us",
          href: "/contact",
        }}
      />

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <span className="font-semibold uppercase tracking-widest text-[#E97304]">
              Computer Training
            </span>

            <h2 className="mt-2 text-4xl font-bold text-[#52658C]">
              Our Computer Packages
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-gray-600">
              Acquire practical digital skills through industry-relevant
              training delivered by experienced instructors in a supportive,
              hands-on learning environment.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              // <CourseCard detail1={""} detail2={""} key={course.title} {...course} />
              <p>Under construction</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
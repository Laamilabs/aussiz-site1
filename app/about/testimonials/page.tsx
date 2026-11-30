import Link from "next/link";
import Hero from "../../components/Hero";
import { createPageMetadata } from "../../seo";
import { body, display } from "../../fonts";

export const metadata = createPageMetadata({
  title: "Student reviews of Aussiz Education",
  description: "Read Google reviews from learners about IELTS, German, English and other training at Aussiz Education & Training in Eldoret.",
  path: "/about/testimonials",
});

const featuredReview = {
  name: "Sharon Wabwile",
  text: "I did my classes online.They were well coordinated by Innerculate. It took about 6 weeks of two hour sessions on weekdays. This greatly boosted my confidence and positively contributed to my high ielts score.",
  course: "IELTS training",
};

const reviews = [
  { name: "Terry", course: "German exam preparation", text: "🥳🥳Ausizz is an excellent institution for German exam preparation. The lessons are well-structured, practical, and engaging. The teachers are supportive and professional. I gained a lot of knowledge and confidence. Highly recommended!❣️❣️" },
  { name: "Samuel Iburu", course: "IELTS training", text: "I had a great experience at this IELTS school. The teachers were friendly, the study materials were helpful, and the learning environment was motivating. Thanks to their guidance, I improved my English skills and felt well-prepared for the IELTS test." },
  { name: "Joy koech", course: "German exam preparation", text: "The best place for effective German exam preparation! 🇩🇪💯 A place of motivation, support, and success! 📚✨ Ausiz is where I met my full potential. …" },
  { name: "Khakali John", course: "Learning environment", text: "Aussiz is an outstanding institution with a welcoming environment and exceptionally dedicated teachers. The supportive leadership ensures every student receives the attention and guidance needed to succeed academically and personally." },
  { name: "Marione Echwa", course: "Exam preparation", text: "I highly recommend Aussiz because their learning process is well elaborate and easy to be understood by both first and slow learners.Many tests are given which enables one to be well aware of the trends set for the various exams. Additionally, the teacher's are the best they give support and guide us accordingly." },
  { name: "Isaac Kibet", course: "IELTS training", text: "Very helpful institution.Helped me to get an overall band 8 in IELTS with friendly and supportive teachers plus excellent facilities as they are a recognised test centre.Highly recommend 👏" },
  { name: "Cornelius Kemei", course: "Training and exams", text: "Aussiz education center give excellent training as well as the best place for your examination" },
  { name: "Michael Ronoh Jr", course: "German language", text: "Aussiz Education and training institute offers great and informed teaching of the German Language,attention to detail and helpful to all students . I would higly recommend it" },
  { name: "Winnie Sang", course: "Language training", text: "It's been a great experience Aussiz to the world .The best place to be,great tutors , impactful and dedicated towards the best band I would recommend  to anyone looking for the best training center" },
  { name: "Winnerjoy", course: "German exam preparation", text: "🥳🥳 getting yourself to prepare for German exams in Aussiz is the best experience ever!!! …" },
  { name: "Carlos Kurgat", course: "IELTS training", text: "I really enjoyed my IELTS course at Aussiz. The teachers were very supportive and knowledgeable, and their guidance really helped me improve a lot in all the test areas. I appreciate their clear teaching style." },
  { name: "Novah", course: "Language training", text: "Its been a great place to be impactful tutors soo dedicated and teaching with alot of passion i would recommend anyone looking for  the best place to a higher band thanks soo much may God bless Aussiz" },
  { name: "Joan Jerotich", course: "IELTS training", text: "Studying IELTS at this center was fantastic , I enjoyed the lecture classes with the help of the great lecturers . I would recommend this center to anyone who wants to study IELTS and improve their bands . Be blessed AUSSIZ" },
  { name: "Keith Kimutai", course: "English learning", text: "I’m deeply grateful to the institution where I learned English, as it laid a strong foundation for my growth and confidence in communication. The support and quality education I received there played a key role in my excellence and success." },
  { name: "Linda Chepsoiyo", course: "Learning environment", text: "The environment of the place is comfortable, classes are effective and the people are really great" },
  { name: "Lilian Jerotich", course: "IELTS training", text: "Studying IELTS in this institution has been interesting and fun,i have had the owner of gaining vast knowledge from the Teachers and management have been Good all through. May God bless AUSIZ" },
  { name: "Carly Chumba", course: "IELTS training", text: "Aussiz is the best place to achieve your desired band score since they are overally friendly and have the necessary facilities that simulate the actual IELTS conditions" },
  { name: "Myler Sidang", course: "Student support", text: "I would highly recommend someone to study at Aussiz Education,,they offer quality time to the students and also help them individually Incase of more clarification. Had a wonderful experience!" },
  { name: "Donne Busienei", course: "IELTS training", text: "Had an awesome experience at Aussiz while studying for IELTS. I would definitely recommend." },
  { name: "Sharon Chepkurui", course: "German exam preparation", text: "I had a great experience at Aussiz during my German exams preparation , being around supportive teachers both physically and emotionally helped me a lot in gaining confidence during my exam. Ich empfehle allem bei Aussiz zu trainieren ☺️" },
  { name: "Brian Kiptanui", course: "IELTS training", text: "One of the best training institutions I’ve ever attended. Great pace, high-quality materials, and instructors who actually know the industry inside and out. I left feeling inspired and equipped with top notch strategies I used to pass my IELTS exam. Worth every penny!" },
  { name: "Lameck Kiplagat", course: "IELTS training", text: "Great experience overall. The tutors are helpful, the lessons are well-structured, and the practice sessions are very effective. I would recommend this center to anyone looking to get or  improve their band score" },
  { name: "Sashaaa", course: "Student support", text: "The conduction of the classes are nice but i personally think that the new students should be taken care off in the sense that , they should be guided on how things are done in the classes and sessions so that they can follow up with some ease. It's a good institution!" },
  { name: "Tenai Lyne", course: "IELTS and computer packages", text: "Aussiz is very good at keeping time giving students for classes and ensures that the students get what is taught and respond to any questions  from students on Ielts and computer package.It also gives students an opportunity to decide when to take a program" },
  { name: "Alvin Kemboi", course: "Caregiving and IELTS", text: "AUSSIZ is the best place offering caregiving,and IELTS  I would highly recommend ." },
  { name: "Ereu Victor", course: "IELTS training", text: "Studying IELTS in this institution has been interesting and fun,i have had the owner of gaining vast knowledge from the Teachers and management have been Good all through." },
  { name: "BILHA SITIENEI", course: "Training", text: "It was the best training center with qualified staff and I appreciate there efforts,be blessed 🙏" },
  { name: "Abbie Chelaa", course: "Exam preparation", text: "Complete follow up\nSocial trainers\nAppropriate bands 💯" },
  { name: "Victor Kipchumba", course: "IELTS training", text: "The study at the institutions were really interesting.The amazing support from. Tutors builds us with constant confidence. They were  simply the best , I recommend for anyone serious about ielts to join the institution." },
  { name: "Mercy Jebitok", course: "IELTS training", text: "Best ielts Training i have ever had. clear lessons  ,practical tips and amazing supportive teachers . Aussiz  education and training truly prepares you to succeed.  I recommend the school 10/10" },
  { name: "Ruth Rutto", course: "IELTS, caregiving and computer packages", text: "The best place to learn IELTS, Care giving and computer packages.They have very good down-to-earth tutors, furthermore they are trained by the British Council.As a result you are assured of good results for your IELTS.I recommend this school to everyone who wants to explore their lives abroad, besides they have Online classes too" },
  { name: "Lorna Jepleting", course: "IELTS training", text: "They are offering the best IELTS training" },
  { name: "Stanley Kibiwot", course: "Student experience", text: "Nice place to achieve your goals" },
];

function Stars() {
  return <span aria-label="5 out of 5 stars" className="tracking-[0.16em] text-[#E97304]">★★★★★</span>;
}

export default function TestimonialsPage() {
  return (
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-hero-body)] [color-scheme:light]`}>
      <Hero
        title="What our learners say"
        subtitle="Read feedback shared by students and visitors about their training, exam preparation and experience at Aussiz."
        ctaPrimary={{ label: "Explore our programmes", href: "/programs" }}
        ctaSecondary={{ label: "Get in touch", href: "/contact" }}
      />

      <section aria-labelledby="reviews-heading" className="bg-[#F3F6F9] px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-slate-600">Google reviews</p>
            <h2 id="reviews-heading" className="font-[family-name:var(--font-hero-display)] text-3xl font-bold tracking-tight text-[#003347] sm:text-4xl">Experiences from our learners</h2>
            <p className="mt-3 leading-relaxed text-slate-600">Reviews are shown as shared, including individual experiences and feedback.</p>
          </div>

          <figure className="mb-8 grid overflow-hidden rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white lg:grid-cols-[0.8fr_1.2fr]">
            <figcaption className="flex flex-col justify-between gap-6 bg-[#003347] p-6 text-white sm:p-8">
              <div>
                <p className="text-sm font-semibold text-white/70">Featured Google review</p>
                <div className="mt-3"><Stars /></div>
              </div>
              <div>
                <span className="block font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight">{featuredReview.name}</span>
                <span className="mt-1 block text-sm text-white/70">{featuredReview.course}</span>
              </div>
            </figcaption>
            <blockquote className="p-6 font-[family-name:var(--font-hero-display)] text-lg font-semibold leading-relaxed tracking-tight text-[#003347] sm:p-8 sm:text-xl">
              “{featuredReview.text}”
            </blockquote>
          </figure>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <li key={review.name}>
                <figure className="flex h-full flex-col rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <Stars />
                    <span className="text-xs font-medium text-slate-500">Google review</span>
                  </div>
                  <blockquote className="my-5 flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-700">“{review.text}”</blockquote>
                  <figcaption className="border-t border-[#003347]/15 pt-4">
                    <span className="block font-semibold text-[#003347]">{review.name}</span>
                    <span className="mt-1 block text-xs text-slate-500">{review.course}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t-4 border-[#E97304] bg-[#003347] px-4 py-10 text-white sm:px-6 md:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-hero-display)] text-2xl font-bold tracking-tight sm:text-3xl">Start your own learning journey</h2>
            <p className="mt-2 text-white/75">Talk with our team about courses, exam preparation and class options.</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-sm bg-[#E97304] px-6 py-3 font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Contact us <span aria-hidden="true" className="ml-2">→</span></Link>
        </div>
      </section>
    </div>
  );
}

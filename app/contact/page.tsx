import BookingForm from "../components/BookingForm";

export const metadata = {
  title: "Contact Us — Book an Appointment",
  description: "Get in touch with Aussiz Education & Training Ltd in Eldoret, Kenya. Book an appointment for IELTS, PTE, or German language courses.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-baltic-blue text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-lg text-blue-100 mb-10">
            Visit our centre in Eldoret, call us, or fill out the booking form
            below to get started.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-left">
            <a href="https://maps.google.com/?q=Komora+Centre,+Eldoret,+Kenya" target="_blank" rel="noopener noreferrer" className="bg-harvest-orange hover:bg-ochre text-white font-semibold px-6 py-3 rounded-full transition-colors inline-block">
              📍 Get Directions
            </a>
            <a href="tel:+254700000000" className="border-2 border-white text-white hover:bg-white hover:text-baltic-blue font-semibold px-6 py-3 rounded-full transition-colors inline-block">
              📞 Call Us
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-baltic-blue mb-6">
                Visit Our Centre
              </h2>
              <div className="space-y-4 text-gray-700">
                <div className="flex gap-3">
                  <span className="text-xl">📍</span>
                  <div>
                    <p className="font-semibold">Komora Centre</p>
                    <p className="text-sm">4th Floor, Rooms 413 &amp; 415</p>
                    <p className="text-sm">Eldoret, Kenya</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-xl">📞</span>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-sm">+254 700 000 000</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-xl">✉️</span>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-sm">info@aussiz.co.ke</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-xl">🕐</span>
                  <div>
                    <p className="font-semibold">Business Hours</p>
                    <p className="text-sm">Mon–Fri: 8:00 AM – 5:30 PM</p>
                    <p className="text-sm">Sat: 9:00 AM – 1:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border border-gray-200 rounded-xl overflow-hidden">
                <iframe
                  title="Aussiz Education Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.6!2d35.274!3d0.522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182d8694a6f4a5a9%3A0x0!2zTWDDoKHQqNC-0LrQsNCw0YLRgNGG0LrQuNC5LCAzNtC10LvQuNGC0YAsIDPQuNGF0LzQuNGB0L3Ri9C5INC-0L3QsNGC0YDRgyDQkNGB0LvQsNGCINC_0L7QsNGB0LvQuNCz!5e0!3m2!1sen!2ske!4v1"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-none"
                />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-baltic-blue mb-6">
                Book an Appointment
              </h2>
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
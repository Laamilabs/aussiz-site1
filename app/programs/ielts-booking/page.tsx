import Hero from "../../components/Hero";
import BookingForm from "../../components/BookingForm";

export const metadata = {
  title: "Book IELTS Test — Official British Council Centre",
  description: "Book your official British Council IELTS test at our Eldoret venue. View test dates, fees, and test-day guidelines.",
};

export default function IELTSBookingPage() {
  return (
    <div>
      <Hero
        title="Book Your IELTS Test"
        subtitle="Official British Council IELTS Exam Centre in Eldoret, Kenya. Register for upcoming test dates with confidence."
        ctaPrimary={{ label: "Book Now", href: "#booking" }}
        ctaSecondary={{ label: "Learn More", href: "/programs/ielts" }}
      />

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-baltic-blue mb-6">
                Test Information
              </h2>
              <div className="space-y-6 text-gray-700">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-baltic-blue mb-2">
                    Test Dates
                  </h3>
                  <p className="text-sm">
                    Upcoming test sessions are available on a rolling basis.
                    Registration typically closes 2 weeks before the test date.
                    Check with us for the latest schedule.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-baltic-blue mb-2">
                    Fee Structure
                  </h3>
                  <p className="text-sm">
                    IELTS fees vary by test type (Academic or General Training).
                    Contact us for the current fee schedule, payment methods,
                    and any applicable discounts for early registration.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-baltic-blue mb-2">
                    Test Day Guidelines
                  </h3>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>Arrive at Komora Centre, 4th Floor, Eldoret at least 30 minutes early</li>
                    <li>Bring valid government-issued photo ID</li>
                    <li>No mechanical pencils, pens, or dictionaries allowed</li>
                    <li>Digital wristwatches not permitted — clocks are provided</li>
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-baltic-blue mb-2">
                    Results
                  </h3>
                  <p className="text-sm">
                    Results are available online 13 calendar days after the test.
                    You will receive a Test Report Form (TRF) by mail and can
                    send additional copies to receiving organisations.
                  </p>
                </div>
              </div>
            </div>

            <div id="booking">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
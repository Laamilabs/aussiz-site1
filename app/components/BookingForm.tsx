"use client";

export default function BookingForm() {
  return (
    <form className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm max-w-lg mx-auto">
      <h3 className="text-xl font-semibold text-baltic-blue mb-6 text-center">
        Book an Appointment
      </h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-harvest-orange focus:border-harvest-orange outline-none"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-harvest-orange focus:border-harvest-orange outline-none"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-harvest-orange focus:border-harvest-orange outline-none"
            placeholder="+254 ..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course / Service
          </label>
          <select
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-harvest-orange focus:border-harvest-orange outline-none bg-white"
          >
            <option value="">Select a course</option>
            <option value="ielts">IELTS Training</option>
            <option value="pte">PTE Academic Training</option>
            <option value="german">German Language (A1-B2)</option>
            <option value="ielts-booking">Official IELTS Exam Booking</option>
            <option value="other">Other Inquiry</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-harvest-orange focus:border-harvest-orange outline-none resize-none"
            placeholder="Tell us about your goals..."
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-harvest-orange hover:bg-ochre text-white font-semibold py-3 rounded-lg transition-colors"
        >
          Submit Booking Request
        </button>
      </div>
    </form>
  );
}
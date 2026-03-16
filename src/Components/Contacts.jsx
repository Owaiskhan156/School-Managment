import React from 'react'

export default function Contacts() {
  return (
    <div>
      <section className="bg-white py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-3">Leave Us A Message</h2>
          <p className="text-center text-zinc-600 mb-8">
            Have a question about admissions, fees, or academics? Share your details and our team will get back to you.
          </p>
          <div className="flex flex-wrap justify-between items-start gap-6">
            <div className="w-full md:w-1/2 bg-zinc-50 p-6 rounded-2xl shadow-lg border border-zinc-100">
              <form action="#" method="POST" className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="block w-full p-2.5 rounded-lg border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="block w-full p-2.5 rounded-lg border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <textarea
                  placeholder="Your Message"
                  className="block w-full p-2.5 rounded-lg border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  rows="4"
                ></textarea>
                <button
                  type="submit"
                  className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>
            <div className="w-full md:w-1/2 mt-2 md:mt-0 rounded-2xl overflow-hidden shadow-lg border border-zinc-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3617.1488597583134!2d66.9873628!3d24.9610495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb36a9a050cef1f%3A0x6be5d88d25ecd0cc!2sRehmat%20Chowk%20Bus%20Stop!5e0!3m2!1sen!2s!4v1715771131042!5m2!1sen!2s"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="School location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

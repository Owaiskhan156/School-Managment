import React from 'react'

const TESTIMONIAL_IMG_1 = 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400';
const TESTIMONIAL_IMG_2 = 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400';

export default function TwoCards() {
  return (
    <div>
      <section className="text-center py-12">
        <div className="flex flex-wrap justify-center gap-6 px-4">
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-sm">
            <img
              src={TESTIMONIAL_IMG_1}
              alt="Student testimonial"
              className="rounded-full mx-auto mb-4 h-40 w-40 object-cover"
            />
            <p className="text-zinc-800 text-sm">
              “The teachers are very supportive and the environment motivates me to do better every day.”
            </p>
            <p className="font-semibold mt-4">Rehana Malik</p>
            <p className="text-zinc-600 text-xs">Grade 9 Student</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-sm">
            <img
              src={TESTIMONIAL_IMG_2}
              alt="Parent testimonial"
              className="rounded-full mx-auto mb-4 h-40 w-40 object-cover"
            />
            <p className="text-zinc-800 text-sm">
              “HP School focuses on discipline, values and academics. I’m happy with my child’s progress.”
            </p>
            <p className="font-semibold mt-4">Farhan Ansari</p>
            <p className="text-zinc-600 text-xs">Parent</p>
          </div>
        </div>
      </section>
    </div>
  )
}

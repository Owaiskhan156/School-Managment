import React from 'react';
import { Link } from 'react-router-dom';

const HERO_IMAGE = 'https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop';
const CARD_TEACHER = 'https://images.pexels.com/photos/5212335/pexels-photo-5212335.jpeg?auto=compress&cs=tinysrgb&w=400';
const CARD_PRINCIPAL = 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=400';
const CARD_MANAGER = 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400';

export default function Home() {
  return (
    <div className="bg-white text-gray-900" style={{ overflowX: 'hidden' }}>
      <style>{`
        html, body, #root {
          overflow-x: hidden !important;
        }
        .fade-in {
          opacity: 0;
          animation: simpleFadeIn 1s forwards;
        }
        @keyframes simpleFadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>

      {/* ===== HERO SECTION (Side-by-side: left text, right image) ===== */}
      <section className="min-h-screen flex items-center justify-center px-4 bg-white">
        <div className="w-full max-w-7xl flex flex-col md:flex-row items-center gap-12 fade-in">
          {/* Left: Text */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              Welcome to <span className="text-blue-600">HP School</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800 my-4">
              Best learning opportunities for every student.
            </h2>
            <p className="mt-2 text-gray-700 max-w-2xl md:max-w-xl mx-auto md:mx-0">
              Our goal is to provide a safe, supportive, and modern learning environment where students can grow academically,
              socially, and emotionally. We focus on developing strong knowledge, critical thinking skills, and good character
              in every student. Through quality education, experienced teachers, and engaging learning activities, we aim to
              inspire students to achieve their full potential.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 mt-5">
              <Link to="/Abouts">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full transition-all">
                  About Us
                </button>
              </Link>
              <Link to="/Contact">
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-2 px-6 rounded-full transition-all">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>

          {/* Right: Image */}
          <div className="flex-1 flex justify-center mt-8 md:mt-0">
            <img
              src={HERO_IMAGE}
              className="w-full max-w-[520px] h-[280px] md:h-[380px] lg:h-[420px] rounded-2xl shadow-md object-cover fade-in"
              alt="Students in classroom"
              style={{ animationDelay: '0.18s' }}
            />
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="py-16 px-4 bg-white fade-in" style={{ animationDelay: '0.3s', animationFillMode: "both" }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-14">
          <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
            <img
              src="https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=650&q=80"
              alt="About HP School"
              className="rounded-xl shadow-md object-cover w-[340px] h-[230px] md:w-[440px] md:h-[280px]"
            />
          </div>
          <div className="md:w-1/2 text-left">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              About <span className="text-blue-600">HP School</span>
            </h2>
            <p className="text-gray-700 mb-3">
              <span className="font-semibold text-gray-800">HP School</span> is committed to high-quality education and holistic development. Our dedicated team and vibrant campus offer students a caring, challenging, and innovative environment that inspires lifelong learning and personal growth.
            </p>
            <ul className="list-disc ml-5 text-gray-600 space-y-1 text-sm">
              <li>Safe, inclusive, and stimulating campus</li>
              <li>Experienced, passionate educators</li>
              <li>Modern learning resources & facilities</li>
              <li>Focus on academics, values, and life skills</li>
              <li>Blend of curricular & extra-curricular activities</li>
            </ul>
            <div className="mt-5">
              <Link to="/Abouts">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full transition-all">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STAFF CARDS SECTION ===== */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
            Meet Our <span className="text-blue-600">Staff</span>
          </h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch fade-in" style={{ animationDelay: '0.4s', animationFillMode: "both" }}>
            {/* Teacher Card */}
            <div className="flex-1 flex flex-col items-center bg-white border border-gray-200 rounded-2xl shadow-sm p-7 mb-6 md:mb-0 transition-transform">
              <img
                src={CARD_TEACHER}
                alt="Teacher"
                className="w-20 h-20 rounded-full mb-3 border-4 border-blue-200 shadow bg-gray-100"
              />
              <h3 className="font-semibold text-lg text-blue-700 mb-2">Teacher</h3>
              <p className="text-center text-sm text-gray-700">
                Dedicated teachers foster strong fundamentals, personal attention, and interactive learning for every child.
              </p>
              <span className="block text-xs font-medium text-gray-400 mt-4">Empathy & Wisdom</span>
            </div>
            {/* Principal Card */}
            <div className="flex-1 flex flex-col items-center bg-white border border-gray-200 rounded-2xl shadow-sm p-7 mb-6 md:mb-0 transition-transform">
              <img
                src={CARD_PRINCIPAL}
                alt="Principal"
                className="w-20 h-20 rounded-full mb-3 border-4 border-blue-200 shadow bg-gray-100"
              />
              <h3 className="font-semibold text-lg text-blue-700 mb-2">Principal</h3>
              <p className="text-center text-sm text-gray-700">
                Visionary leader dedicated to academic excellence, discipline, and all-round development for every student.
              </p>
              <span className="block text-xs font-medium text-gray-400 mt-4">Inspiration & Leadership</span>
            </div>
            {/* Manager Card */}
            <div className="flex-1 flex flex-col items-center bg-white border border-gray-200 rounded-2xl shadow-sm p-7 transition-transform">
              <img
                src={CARD_MANAGER}
                alt="Manager"
                className="w-20 h-20 rounded-full mb-3 border-4 border-blue-200 shadow bg-gray-100"
              />
              <h3 className="font-semibold text-lg text-blue-700 mb-2">Manager</h3>
              <p className="text-center text-sm text-gray-700">
                Ensures seamless administration, modern amenities, and open channels between home & school.
              </p>
              <span className="block text-xs font-medium text-gray-400 mt-4">Care & Organization</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ACADEMIC & CAMPUS LIFE SECTION ===== */}
      <section className="bg-white py-12 px-4 fade-in" style={{ animationDelay: '0.5s', animationFillMode: "both" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Academic <span className="text-blue-600">&</span> Campus Life
          </h2>
          <p className="text-center text-base text-gray-700 max-w-2xl mx-auto mb-10">
            Discover vibrant student life! Modern infrastructure, inspiring staff, and a supportive community help every HP School student soar.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-gray-100 rounded-xl shadow-sm p-6 text-center fade-in" style={{ animationDelay: '0.55s' }}>
              <div className="text-blue-400 mb-2">
                <i className="fas fa-book-open text-3xl"></i>
              </div>
              <span className="block text-xs mb-2 text-blue-700 font-medium">Courses & Classes</span>
              <h3 className="font-semibold text-base text-gray-900 mb-1">Comprehensive Curriculum</h3>
              <p className="text-gray-700 text-sm">From primary to senior, our classes emphasize skills & concepts tailored for every learner.</p>
            </div>
            {/* Card 2 */}
            <div className="bg-gray-100 rounded-xl shadow-sm p-6 text-center fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="text-pink-400 mb-2">
                <i className="fas fa-chalkboard-teacher text-3xl"></i>
              </div>
              <span className="block text-xs mb-2 text-pink-700 font-medium">Experienced Staff</span>
              <h3 className="font-semibold text-base text-gray-900 mb-1">Mentors & Guides</h3>
              <p className="text-gray-700 text-sm">Passionate, qualified teachers nurture both intellect and character with personalized care.</p>
            </div>
            {/* Card 3 */}
            <div className="bg-gray-100 rounded-xl shadow-sm p-6 text-center fade-in" style={{ animationDelay: '0.65s' }}>
              <div className="text-yellow-500 mb-2">
                <i className="fas fa-school text-3xl"></i>
              </div>
              <span className="block text-xs mb-2 text-yellow-700 font-medium">Facilities</span>
              <h3 className="font-semibold text-base text-gray-900 mb-1">Modern Infrastructure</h3>
              <p className="text-gray-700 text-sm">Smart classes, libraries & playgrounds foster creativity, growth, and active learning.</p>
            </div>
            {/* Card 4 */}
            <div className="bg-gray-100 rounded-xl shadow-sm p-6 text-center fade-in" style={{ animationDelay: '0.7s' }}>
              <div className="text-blue-500 mb-2">
                <i className="fas fa-user-plus text-3xl"></i>
              </div>
              <span className="block text-xs mb-2 text-blue-700 font-medium">Admissions</span>
              <h3 className="font-semibold text-base text-gray-900 mb-1">Smooth Admissions</h3>
              <p className="text-gray-700 text-sm">Clear, open process. Supportive guidance for parents at every step of the journey.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

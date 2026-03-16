import React, { useEffect } from 'react';
import ScrollReveal from 'scrollreveal';
import Contacts from '../Components/Contacts';
const CONTACT_HERO_IMAGE = 'https://images.pexels.com/photos/1181398/pexels-photo-1181398.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function Contact() {
  useEffect(() => {
    ScrollReveal().reveal('.reveal-left', {
      distance: '50px',
      duration: 1000,
      easing: 'ease-in-out',
      origin: 'left',
      reset: true,
    });
    ScrollReveal().reveal('.reveal-right', {
      distance: '50px',
      duration: 1000,
      easing: 'ease-in-out',
      origin: 'right',
      reset: true,
    });
    ScrollReveal().reveal('.reveal-bottom', {
      distance: '50px',
      duration: 1000,
      easing: 'ease-in-out',
      origin: 'bottom',
      reset: true,
    });
  }, []);

  return (
    <div>
      <div className="min-h-screen bg-white dark:bg-zinc-800">
        <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 bg-gradient-to-r from-slate-50 via-white to-amber-50 reveal-bottom">
          <div className="md:w-1/2 mb-8 md:mb-0 mx-4 md:mx-0 reveal-left">
            <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-900 dark:text-white mb-4">
              We would love to hear from you
            </h1>
            <p className="text-zinc-600 dark:text-zinc-300 mb-4">
              Whether you have questions about admissions, curriculum or school facilities, our team is here to help.
            </p>
            <p className="text-zinc-600 dark:text-zinc-300">
              HP School, Ahmedabad belongs to the Navjyoti Education Society, Gujarat, a religious and charitable
              registered body under the Registration Act of XXI 1860 and Articles 29 and 30 of the Constitution of
              India.
            </p>
          </div>
          <div className="md:w-1/2 reveal-right">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-amber-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
              <div className="absolute -bottom-8 -right-10 w-52 h-52 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
              <img
                src={CONTACT_HERO_IMAGE}
                className="w-full rounded-3xl shadow-xl relative object-cover"
                alt="School contact illustration"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

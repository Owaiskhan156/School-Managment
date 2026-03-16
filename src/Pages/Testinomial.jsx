import React, { useEffect } from 'react';
import ScrollReveal from 'scrollreveal';
import TwoCards from '../Components/TwoCards';
const TEST_HERO_IMAGE = 'https://images.pexels.com/photos/5212343/pexels-photo-5212343.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function Testinomial() {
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
            <div className="flex flex-col md:flex-row items-center p-8 md:p-12 bg-white reveal-left">
                <div className="flex-1">
                    <img src={TEST_HERO_IMAGE} alt="Students testimonials" className="max-w-full h-auto rounded-3xl shadow-lg object-cover" />
                </div>
                <div className="flex-1 mt-4 md:mt-0 md:ml-4">
                    <h2 className="text-4xl font-bold text-zinc-800 mb-2">Testimonials</h2>
                    <p className="text-zinc-600">
                        HP School, Ahmedabad belongs to the Navjyoti Education Society, a private, religious and charitable
                        registered body under the Registration Act of 1860 and Articles 29 and 30 of the Constitution of India.
                        Our community of students and parents share their experiences of growth, discipline and care.
                    </p>
                </div>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-center reveal-bottom">Testimonials</h2>
            <p className="text-zinc-600 mb-8 text-center reveal-bottom max-w-2xl mx-auto">
                Read what our students and parents say about our teachers, environment, and their overall learning journey.
            </p>

            <div className="reveal-right">
                <TwoCards />
            </div>
            <div className="reveal-left">
                <TwoCards />
            </div>
            <div className="reveal-right">
                <TwoCards />
            </div>
        </div>
    );
}

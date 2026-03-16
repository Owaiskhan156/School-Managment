import React, { useEffect } from 'react';
import ScrollReveal from 'scrollreveal';
import Gallery from '../Components/Gallery';
const BLOG_IMG_1 = 'https://images.pexels.com/photos/842220/pexels-photo-842220.jpeg?auto=compress&cs=tinysrgb&w=800';
const BLOG_IMG_2 = 'https://images.pexels.com/photos/5211430/pexels-photo-5211430.jpeg?auto=compress&cs=tinysrgb&w=800';
const BLOG_IMG_3 = 'https://images.pexels.com/photos/4144222/pexels-photo-4144222.jpeg?auto=compress&cs=tinysrgb&w=800';

export default function Blogs() {
  useEffect(() => {
    const sr = ScrollReveal({
      origin: 'bottom',
      distance: '20px',
      duration: 1000,
      delay: 200,
      reset: false,
    });

    sr.reveal('.gallery-reveal', { interval: 200 });
  }, []);

  return (
    <div>
      <div className="gallery-reveal">
        <Gallery
          Nine={BLOG_IMG_1}
          Ten={BLOG_IMG_2}
          Eleven={BLOG_IMG_3}
        />
      </div>
      <div className="gallery-reveal">
        <Gallery
          Nine={BLOG_IMG_2}
          Eleven={BLOG_IMG_3}
          Ten={BLOG_IMG_1}
        />
      </div>
      <div className="gallery-reveal">
        <Gallery
          Nine={BLOG_IMG_1}
          Ten={BLOG_IMG_2}
          Eleven={BLOG_IMG_3}
        />
      </div>
      <div className="gallery-reveal">
        <Gallery
          Nine={BLOG_IMG_2}
          Eleven={BLOG_IMG_3}
          Ten={BLOG_IMG_1}
        />
      </div>
    </div>
  );
}

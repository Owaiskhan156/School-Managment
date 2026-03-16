import React, { useEffect } from 'react';
import ScrollReveal from 'scrollreveal';
import Gallery from '../Components/Gallery';
const NOTICE_IMG_1 = 'https://images.pexels.com/photos/3747481/pexels-photo-3747481.jpeg?auto=compress&cs=tinysrgb&w=800';
const NOTICE_IMG_2 = 'https://images.pexels.com/photos/4458420/pexels-photo-4458420.jpeg?auto=compress&cs=tinysrgb&w=800';
const NOTICE_IMG_3 = 'https://images.pexels.com/photos/3183165/pexels-photo-3183165.jpeg?auto=compress&cs=tinysrgb&w=800';

export default function NoticeBoard(props) {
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
          Nine={NOTICE_IMG_1}
          Ten={NOTICE_IMG_2}
          Eleven={NOTICE_IMG_3}
        />
      </div>
      <div className="gallery-reveal">
        <Gallery
          Nine={NOTICE_IMG_2}
          Ten={NOTICE_IMG_1}
          Eleven={NOTICE_IMG_3}
        />
      </div>
    </div>
  );
}

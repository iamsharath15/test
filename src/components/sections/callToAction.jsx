import React from 'react';
import Link from 'next/link';
import { RiDownloadLine } from '@remixicon/react';
import SlideUp from '@/utlits/animations/slideUp';

const CallToAction = () => {
  return (
    <section className="call-to-action-area">
      <div className="container">
        <div className="row">
          {/* START CTA AREA */}
          <div className="col-lg-12">
            <SlideUp>
              <div className="about-content-part call-to-action-part text-center">
                <h2>Ready to Build Something Exceptional?</h2>

                <p>
                  We help brands transform ideas into powerful digital
                  experiences. From strategy to execution, our team delivers
                  scalable, high-performance solutions that drive real results.
                </p>

                <div className="hero-btns">
                  <Link href="/contact" className="theme-btn">
                    Start Your Project
                    <i>
                      <RiDownloadLine size={16} />
                    </i>
                  </Link>
                </div>
              </div>
            </SlideUp>
          </div>
          {/* END CTA AREA */}
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

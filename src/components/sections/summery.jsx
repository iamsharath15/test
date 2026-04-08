import React from 'react'
import { RiMailSendLine } from '@remixicon/react'
import SlideUp from '@/utlits/animations/slideUp'

const Summery = () => {
    return (
        <section id="about" className="about-single-area innerpage-single-area">
            <div className="container">
                <div className="row">
                    {/* START IMAGE AREA */}
                    <div className="col-lg-4">
                        <SlideUp>
                            <div className="about-image-part">
                                <img src={"/images/about/profile.png"} alt="Our Agency" />
                            </div>
                        </SlideUp>
                    </div>

                    {/* START CONTENT AREA */}
                    <div className="col-lg-8">
                        <SlideUp>
                            <div className="about-content-part">

                                <h2>
                                    We Are a Creative Digital Agency
                                </h2>

                                <p>
                                    We specialize in crafting high-quality digital experiences 
                                    that help brands grow, scale, and stand out in a competitive market. 
                                    Our team combines strategy, design, and technology to deliver 
                                    impactful solutions tailored to your business needs.
                                </p>

                                <p>
                                    From modern web applications to engaging user interfaces, 
                                    we focus on performance, usability, and innovation. 
                                    With experience across multiple industries, we bring a 
                                    results-driven approach to every project we take on.
                                </p>

                                <div className="hero-btns">
                                    <a href="/contact" className="theme-btn">
                                        Work With Us 
                                        <i><RiMailSendLine size={16} /></i>
                                    </a>
                                </div>

                            </div>
                        </SlideUp>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Summery
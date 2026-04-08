'use client'
import React from 'react'
import Link from 'next/link';
import { RiFacebookCircleFill, RiTwitterXLine, RiLinkedinFill, RiGithubLine, RiCircleFill, RiRocketLine } from '@remixicon/react'
import PartnersMarquee from './partnersMarquee';
import SlideUp from '@/utlits/animations/slideUp';

const Hero = () => {
    return (
        <section id="about" className="about-area">
            <div className="container">
                <div className="row">

                    {/* LEFT SIDE (AGENCY CARD) */}
                    <div className="col-lg-4">
                        <SlideUp>
                            <div className="about-image-part">
                                <img src={"/images/about/profile.png"} alt="Agency" />

                                <h2>PixelCraft Agency</h2>
                                <p>We build modern, scalable digital products.</p>

                                <div className="about-social text-center">
                                    <ul>
                                        <li><Link href="#"><RiFacebookCircleFill size={20} /></Link></li>
                                        <li><Link href="#"><RiTwitterXLine size={20} /></Link></li>
                                        <li><Link href="#"><RiLinkedinFill size={20} /></Link></li>
                                        <li><Link href="#"><RiGithubLine size={20} /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </SlideUp>
                    </div>

                    {/* RIGHT SIDE (CONTENT) */}
                    <div className="col-lg-8">
                        <SlideUp>
                            <div className="about-content-part">

                                <p>🚀 Digital Agency</p>

                                <h2>
                                    We Design & Build High-Performance 
                                    Digital Experiences That Drive Growth
                                </h2>

                                <div className="adress-field">
                                    <ul>
                                        <li className='d-flex align-items-center'>
                                            <i><RiCircleFill size={14} /></i> 
                                            Available for New Projects
                                        </li>
                                    </ul>
                                </div>

                                <div className="hero-btns">
                                    <Link href="/contact" className="theme-btn">
                                        Start a Project 
                                        <i><RiRocketLine size={16} /></i>
                                    </Link>
                                </div>

                            </div>
                        </SlideUp>

                        <SlideUp>
                            <PartnersMarquee />
                        </SlideUp>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero
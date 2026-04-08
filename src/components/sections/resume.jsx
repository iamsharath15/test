import React from 'react'
import { RiBookLine } from '@remixicon/react'
import SlideUp from '@/utlits/animations/slideUp'

const Resume = () => {
    return (
        <section id="resume" className="resume-area">
            <div className="container">
                <div className="resume-items">
                    <div className="row">

                        {/* LEFT SIDE */}
                        <div className="col-xl-6 col-md-6">
                            <div className="single-resume">
                                <h2>Design & Experience</h2>
                                <div className="experience-list">
                                    <Card 
                                        year={'UI/UX'} 
                                        title={'Product & Interface Design'} 
                                        institution={'Modern, user-first designs focused on usability and aesthetics'} 
                                    />
                                    <Card 
                                        year={'Branding'} 
                                        title={'Visual Identity & Branding'} 
                                        institution={'Creating strong, memorable brand experiences'} 
                                    />
                                    <Card 
                                        year={'Research'} 
                                        title={'User Research & Prototyping'} 
                                        institution={'Data-driven design decisions with testing & iteration'} 
                                    />
                                </div>
                            </div>
                        </div>

                        {/* RIGHT SIDE */}
                        <div className="col-xl-6 col-md-6">
                            <div className="experience-list">
                                <div className="single-resume">
                                    <h2>Development & Growth</h2>
                                    <Card 
                                        year={'Frontend'} 
                                        title={'Web & App Development'} 
                                        institution={'Fast, scalable apps using modern frameworks like React & Next.js'} 
                                    />
                                    <Card 
                                        year={'Backend'} 
                                        title={'API & System Architecture'} 
                                        institution={'Robust backend systems with secure and scalable infrastructure'} 
                                    />
                                    <Card 
                                        year={'Strategy'} 
                                        title={'Growth & Optimization'} 
                                        institution={'Performance optimization, SEO, and conversion-focused solutions'} 
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default Resume


const Card = ({ year, title, institution }) => {
    return (
        <SlideUp>
            <div className="resume-item">
                <div className="icon">
                    <RiBookLine />
                </div>
                <div className="content">
                    <span className="years">{year}</span>
                    <h4>{title}</h4>
                    <span className="company">{institution}</span>
                </div>
            </div>
        </SlideUp>
    )
}
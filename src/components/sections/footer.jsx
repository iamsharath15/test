import Link from 'next/link'
import React from 'react'

const Footer = () => {
    const year = new Date().getFullYear()
    return (
        <footer className="main-footer">
            <div className="footer-bottom pt-50 pb-40">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="copyright-text flex items-center justify-center">
                                <p className="text-center">
                                    Copyright @{year}, <Link href="/">Company name</Link> All
                                    Rights Reserved.
                                </p>
                            </div>
                        </div>
                      
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
import React from 'react';
import footerImg from "../../assets/logo-footer.png"
import bgFooter from "../../assets/bg-shadow.png"


const Footer = () => {
    return (
        <div>
            {/* <div className='w-220 h-55 border rounded-2xl bg-white ' style={{backgroundImage:`url(${bgFooter})`}} >

            </div> */}
            <div className='bg-[#06091A] text-white h-197 border style={{backgroundImage: `url(${bgImg})`}}'>
                <div className='flex justify-center mt-70'>
                    <img src={footerImg} alt="" />
                </div>
                <div className='ml-20 mt-20 container mx-auto grid grid-cols-3'>
                    <div>
                        <h3>About Us</h3>
                        <p className='mt-5'>We are a passionate team <br />dedicated to providing the best <br />services to our customers.</p>
                    </div>
                    <div>
                        <h2>Quick Links</h2>
                        <ol className='mt-5'>
                            <li>Home</li>
                            <li>Services</li>
                            <li>About</li>
                            <li>Contact</li>
                        </ol>
                    </div>
                    <div>
                        <h2>Subscribe</h2>
                        <p className='mt-5'>Subscribe to our newsletter for the <br />  latest updates.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
import Link from "next/link"

import { Autoplay, Navigation, Pagination } from "swiper"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 0,
    autoplay: {
        delay: 6000,
        disableOnInteraction: false,
    },
    loop: true,

    // Navigation
    navigation: {
        nextEl: '.owl-next',
        prevEl: '.owl-prev',
    },
    // Pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
}
export default function Slider5() {
    return (
        <>
            <section className="slider style_six">
                <Swiper {...swiperOptions} className="owl_nav_block owl_dots_none theme_carousel">
                    {/*-sldier*/}
                    <SwiperSlide className="slide-item-content">
                        <div className="image-layer" style={{ backgroundImage: 'url(assets/images/slider/banner-6-1.jpg)' }} />
                        <div className="slide-item content_left">
                            <div className="auto-container">
                                <div className="row align-items-center">
                                    <div className="col-md-7">
                                        <div className="slider_content">
                                            <h6 className="animate_up">
                                                <img src="/assets/images/slider/Icon-white.png" className="img-fluid" alt="icon" /> Emaar International
                                            </h6>
                                            <h1 className="animate_left">Sustainable Real Estate<br />
                                                Long‑Term Value</h1>
                                            <div className="button_all animate_down">
                                                <Link href="/about-us" className="theme_btn color_white  animated">Learn More</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="extra_content_box" style={{ backgroundImage: 'url(assets/images/line.png)' }}>
                                <h4>Investor Relations</h4>
                                <p>ir@emaarinternational.com | +971 4 000 0000</p>
                                <Link href="/contact">Contact Us</Link>
                            </div>
                        </div>
                    </SwiperSlide>
                    {/*-slider*/}
                    {/*-sldier*/}
                    <SwiperSlide className="slide-item-content">
                        <div className="image-layer" style={{ backgroundImage: 'url(assets/images/slider/banner-6-2.jpg)' }} />
                        <div className="slide-item content_left">
                            <div className="auto-container">
                                <div className="row align-items-center">
                                    <div className="col-md-6">
                                        <div className="slider_content">
                                            <h6 className="animate_up">
                                                <img src="/assets/images/slider/Icon-white.png" className="img-fluid" alt="icon" /> Emaar International
                                            </h6>
                                            <h1 className="animate_left">Strategic Capital<br />
                                                Real Estate & Hospitality</h1>
                                            <div className="button_all animate_down">
                                                <Link href="/services" className="theme_btn color_white  animated">Our Services</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    {/*-slider*/}
                    {/*-sldier*/}
                    <SwiperSlide className="slide-item-content">
                        <div className="image-layer" style={{ backgroundImage: 'url(assets/images/slider/banner-6-3.jpg)' }} />
                        <div className="slide-item content_left">
                            <div className="auto-container">
                                <div className="row align-items-center">
                                    <div className="col-md-6">
                                        <div className="slider_content">
                                            <h6 className="animate_up">
                                                <img src="/assets/images/slider/Icon-white.png" className="img-fluid" alt="icon" /> Emaar International
                                            </h6>
                                            <h1 className="animate_left">Trusted Partnerships<br />
                                                Asset Management</h1>
                                            <div className="button_all animate_down">
                                                <Link href="/contact" className="theme_btn color_white  animated">Contact IR</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    {/*-slider*/}
                    <div className="owl-nav">
                        <button type="button" role="presentation" className="owl-prev">
                            <i className="fi-rs-arrow-small-left" />
                        </button>
                        <button type="button" role="presentation" className="owl-next">
                            <i className="fi-rs-arrow-small-right" />
                        </button>
                    </div>
                </Swiper>
            </section>

        </>
    )
}

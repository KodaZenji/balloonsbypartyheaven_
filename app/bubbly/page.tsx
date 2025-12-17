
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export default function Page() {
	const [secondLoaded, setSecondLoaded] = useState(false);
	const [thirdLoaded, setThirdLoaded] = useState(false);

	useEffect(() => {
		const slides = Array.from(document.querySelectorAll('.hero-slide')) as HTMLElement[];
		let currentSlide = slides.findIndex(s => s.classList.contains('active'));
		if (currentSlide < 0) currentSlide = 0;

		const slideInterval = setInterval(() => {
			if (slides.length === 0) return;
			slides[currentSlide].classList.remove('active');
			currentSlide = (currentSlide + 1) % slides.length;
			slides[currentSlide].classList.add('active');
		}, 5000);

		const observerOptions = { threshold: 0.2, rootMargin: '0px 0px -100px 0px' };
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) entry.target.classList.add('visible');
			});
		}, observerOptions);

		document.querySelectorAll('section').forEach(section => observer.observe(section));

		const anchors = Array.from(document.querySelectorAll('a[href^="#"]')) as HTMLAnchorElement[];
		const onAnchorClick = (e: Event) => {
			e.preventDefault();
			const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
			if (!href) return;
			const target = document.querySelector(href);
			if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		};
		anchors.forEach(a => a.addEventListener('click', onAnchorClick));

		const onScroll = () => {
			const scrolled = window.pageYOffset;
			const floatElements = Array.from(document.querySelectorAll('.float-element')) as HTMLElement[];
			floatElements.forEach((el, i) => {
				const speed = (i + 1) * 0.1;
				el.style.transform = `translate(${scrolled * speed * 0.1}px, ${scrolled * speed}px)`;
			});
		};
		window.addEventListener('scroll', onScroll);

		return () => {
			clearInterval(slideInterval);
			observer.disconnect();
			anchors.forEach(a => a.removeEventListener('click', onAnchorClick));
			window.removeEventListener('scroll', onScroll);
		};
	}, []);

	return (
		<>
			{/* Floating Background Elements */}
			<div className="float-element float-1" />
			<div className="float-element float-2" />
			<div className="float-element float-3" />

			{/* Navigation */}
			<nav>
				<div className="logo">Party Heaven</div>
				<ul className="nav-links">
					<li><a href="#portfolio">Portfolio</a></li>
					<li><a href="#services">Services</a></li>
					<li><a href="#tutorials">Tutorials</a></li>
					<li><a href="#about">About</a></li>
					<li><a href="#contact">Contact</a></li>
				</ul>
			</nav>

			{/* Hero Section with Slideshow */}
			<section className="hero">
				<div className="hero-slide active">
					<div className="slide-bg" style={{ background: 'linear-gradient(135deg, #FF6B9D 0%, #FFC837 100%)' }} />
                    <Image src="/event-2.webp" alt="Balloon Installation" width={400} height={300} className="slide-bg w-full object-cover transition-transform duration-700 group-hover:scale-110"/>
					<div className="hero-content">
						<h1>ELEVATE</h1>
						<p>Contemporary Balloon Artistry</p>
						<a href="#contact" className="cta-button">Book Your Event</a>
					</div>
				</div>

				<div className="hero-slide">
					<div className="slide-bg" style={{ background: 'linear-gradient(135deg, #8A2BE2 0%, #4ECDC4 100%)' }} />
                    <img src="https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1600&q=90" alt="Balloon Installation" width={400} height={300} className="slide-bg w-full object-cover transition-transform duration-700 group-hover:scale-110"/>
					<div className="hero-content">
						<h1>CREATE</h1>
						<p>Sculptural Installations</p>
						<a href="#portfolio" className="cta-button">View Gallery</a>
					</div>
				</div>

				<div className="hero-slide">
					<div className="slide-bg" style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #FF6B9D 100%)' }} />
                    <img src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&q=90" alt="Balloon Installation" width={400} height={300} className="slide-bg w-full object-cover transition-transform duration-700 group-hover:scale-110"/>
					<div className="hero-content">
						<h1>INSPIRE</h1>
						<p>Learn the Art</p>
						<a href="#tutorials" className="cta-button">Watch Tutorials</a>
					</div>
				</div>
			</section>

			{/* Portfolio Section */}
			<section id="portfolio" className="portfolio">
				<div className="gallery-container">
					<h2 className="section-title">Portfolio</h2>
					<div className="gallery-grid">
						<div className="gallery-item">
                            <Image src="/event-4.webp" alt="Balloon Installation" width={400} height={300} className="object-cover transition-transform duration-700 group-hover:scale-110"/>
							<div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #FF6B9D 20%, #FFC837 80%)' }} />
                            
							<div className="gallery-overlay">
								<h3>Organic Arch</h3>
								<p>Wedding Installation</p>
							</div>
						</div>
						<div className="gallery-item">
                            <Image src="/event-5.webp" alt="Balloon Installation" width={400} height={300} className="object-cover transition-transform duration-700 group-hover:scale-110"/>
							<div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #8A2BE2 20%, #4ECDC4 80%)' }} />
							<div className="gallery-overlay">
								<h3>Celestial Sphere</h3>
								<p>Corporate Event</p>
							</div>
						</div>
						<div className="gallery-item">
                            <Image src="/event-6.webp" alt="Balloon Installation" width={400} height={300} className="object-cover transition-transform duration-700 group-hover:scale-110"/>
							<div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #4ECDC4 20%, #FF6B9D 80%)' }} />
							<div className="gallery-overlay">
								<h3>Rainbow Cascade</h3>
								<p>Birthday Celebration</p>
							</div>
						</div>
						<div className="gallery-item">
                            <Image src="/custom-bouquet.jpg" alt="Balloon Installation" width={400} height={300} className="object-cover transition-transform duration-700 group-hover:scale-110"/>
							<div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #FFC837 20%, #8A2BE2 80%)' }} />
							<div className="gallery-overlay">
								<h3>Geometric Dreams</h3>
								<p>Art Gallery Opening</p>
							</div>
						</div>
						<div className="gallery-item">
                            <Image src="/arch-installations.jpg" alt="Balloon Installation" width={400} height={300} className="object-cover transition-transform duration-700 group-hover:scale-110"/>
							<div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #FF6B9D 20%, #8A2BE2 80%)' }} />
							<div className="gallery-overlay">
								<h3>Floating Garden</h3>
								<p>Garden Party</p>
							</div>
						</div>
						<div className="gallery-item">
                            <Image src="/event-1.webp" alt="Balloon Installation" width={400} height={300} className="object-cover transition-transform duration-700 group-hover:scale-110"/>
							<div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #4ECDC4 20%, #FFC837 80%)' }} />
							<div className="gallery-overlay">
								<h3>Abstract Form</h3>
								<p>Museum Installation</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Services Section */}
			<section id="services" className="services">
				<div style={{ width: '100%', maxWidth: '1400px' }}>
					<h2 className="section-title">Services</h2>
					<div className="services-grid">
						<div className="service-card">
							<div className="service-icon">✨</div>
							<h3>Event Décor</h3>
							<p>Transform your space with breathtaking balloon installations tailored to your vision. From intimate gatherings to grand celebrations, we create immersive environments that captivate and inspire.</p>
						</div>
						<div className="service-card">
							<div className="service-icon">🎨</div>
							<h3>Custom Sculptures</h3>
							<p>Commission unique balloon art pieces that push creative boundaries. Each sculpture is a bespoke creation, blending artistic vision with technical mastery to deliver unforgettable visual statements.</p>
						</div>
						<div className="service-card">
							<div className="service-icon">🎈</div>
							<h3>Party Installations</h3>
							<p>Elevate birthdays, baby showers, and special occasions with dynamic balloon arrangements. We craft experiences that blend playful energy with sophisticated design sensibilities.</p>
						</div>
					</div>
				</div>
			</section>

			{/* YouTube Section */}
			<section id="tutorials" className="youtube">
				<div className="youtube-container">
					<h2 className="section-title">Tutorials</h2>
					<p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#666', marginBottom: '3rem' }}>Learn the art of balloon design through step-by-step video guides</p>
					<div className="video-grid">
						<div className="video-card">
							<div className="video-thumbnail">
								<div className="video-embed" style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
									<iframe
										src="https://www.youtube.com/embed/KtOFlnV3RNs"
										title="Create With Me For A 40th Birthday Boat Party || Balloon Decoration Tutorial"
										frameBorder="0"
										allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
										referrerPolicy="strict-origin-when-cross-origin"
										allowFullScreen
										style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
									/>
								</div>
							</div>
							<div className="video-info">
								<h3>Organic Balloon Arch Masterclass</h3>
								<p>Learn the techniques behind creating flowing, asymmetric balloon arches</p>
							</div>
						</div>
							<div className="video-card">
								<div
									className="video-thumbnail"
									style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #FFC837 100%)' }}
									onClick={() => setSecondLoaded(true)}
								>
									{secondLoaded ? (
										<div className="video-embed" style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
											<iframe
												src="https://www.youtube.com/embed/frHwQ-D8Z4U"
												title="Sculptural Balloon Design Basics"
												frameBorder="0"
												allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
												referrerPolicy="strict-origin-when-cross-origin"
												allowFullScreen
												style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
											/>
										</div>
									) : (
										<>
											<Image src="/centerpieces.webp" alt="Balloon Installation" width={400} height={300} className="w-full object-cover transition-transform duration-700 group-hover:scale-110"/>
											<div className="play-icon">▶</div>
										</>
									)}
								</div>
								<div className="video-info">
									<h3>Sculptural Balloon Design Basics</h3>
									<p>Master the fundamentals of creating three-dimensional balloon sculptures</p>
								</div>
							</div>
						<div className="video-card">
							<div className="video-thumbnail">
								<div className="video-embed" style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
									<iframe
										src="https://www.youtube.com/embed/9rjzhD_VuM8"
										title="When decorators come together to create magic || Chaos or Chaotic? || Balloon decoration setup"
										frameBorder="0"
										allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
										referrerPolicy="strict-origin-when-cross-origin"
										allowFullScreen
										style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
									/>
								</div>
							</div>
							<div className="video-info">
								<h3>Color Theory for Balloon Artists</h3>
								<p>Discover how to create stunning color combinations and gradients</p>
							</div>
						</div>
						<div className="video-card">
							<div className="video-thumbnail">
								<div className="video-embed" style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
									<iframe
										src="https://www.youtube.com/embed/1GvCbrYxkQE"
										title="How to make a Balloon flower petals || Learn how to make a Balloon flower || Balloon tutorial"
										frameBorder="0"
										allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
										referrerPolicy="strict-origin-when-cross-origin"
										allowFullScreen
										style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
									/>
								</div>
							</div>
							<div className="video-info">
								<h3>Installation Tips & Tricks</h3>
								<p>Professional techniques for creating durable, stunning installations</p>
							</div>
						</div>
					</div>
					<div style={{ textAlign: 'center', marginTop: '3rem' }}>
						<a href="#" className="cta-button">Subscribe to Channel</a>
					</div>
				</div>
			</section>

			{/* About Section */}
			<section id="about" className="about">
				<div className="about-content">
					<Image src="/balloon-wall.jpg" alt="Balloon Installation" width={400} height={300} className="about-image w-full object-cover transition-transform duration-700 group-hover:scale-110"/>
					<div className="about-text">
						<h2>The Artist</h2>
						<p>For over a decade, I&apos;ve been transforming spaces through the unexpected medium of balloon art. What began as a fascination with color and form has evolved into a practice that challenges perceptions of what balloons can be.</p>
						<p>My work exists at the intersection of contemporary art and celebratory design. Each installation is a study in composition, movement, and the delicate balance between playfulness and sophistication.</p>
						<p>From intimate private events to large-scale public installations, I approach every project as an opportunity to create something extraordinary—work that lingers in memory long after the balloons have deflated.</p>
						<a href="#contact" className="cta-button">Let&apos;s Collaborate</a>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section id="contact" className="cta-section">
				<div>
					<h2>Let&apos;s Create Together</h2>
					<p>Transform your next event into an unforgettable experience</p>
					<div className="cta-buttons">
						<a href="#" className="cta-button-secondary">Book Consultation</a>
						<a href="#" className="cta-button-secondary">View Full Portfolio</a>
					</div>
				</div>
			</section>
		</>
	);
}


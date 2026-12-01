import BannerSlider from '../components/home/BannerSlider';
import WelcomeSection from '../components/home/WelcomeSection';
import HomeServicesSection from '../components/home/HomeServicesSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import ParallaxSection from '../components/home/ParallaxSection';
import TestimonialsSlider from '../components/home/TestimonialsSlider';
import HomeContactSection from '../components/home/HomeContactSection';
import HomeGallerySection from '../components/home/HomeGallerySection';

export default function HomePage() {
  return (
    <>
      <BannerSlider />
      <WelcomeSection />
      <HomeServicesSection />
      <WhyChooseUsSection />
      <ParallaxSection />
      <TestimonialsSlider />
      <HomeContactSection />
      <HomeGallerySection />
    </>
  );
}

import Hero from '../components/home/Hero.jsx';
import PrincipalMessage from '../components/home/PrincipalMessage.jsx';
import AboutSchool from '../components/home/AboutSchool.jsx';
import WhyChooseUs from '../components/home/WhyChooseUs.jsx';
import AcademicPrograms from '../components/home/AcademicPrograms.jsx';
import SmartClassrooms from '../components/home/SmartClassrooms.jsx';
import SchoolFacilities from '../components/home/SchoolFacilities.jsx';
import LatestNews from '../components/home/LatestNews.jsx';
import UpcomingEvents from '../components/home/UpcomingEvents.jsx';
import StudentAchievements from '../components/home/StudentAchievements.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import AdmissionBanner from '../components/home/AdmissionBanner.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <PrincipalMessage />
      <AboutSchool />
      <WhyChooseUs />
      <AcademicPrograms />
      <SmartClassrooms />
      <SchoolFacilities />
      <UpcomingEvents />
      <LatestNews />
      <StudentAchievements />
      <Testimonials />
      <AdmissionBanner />
    </>
  );
}

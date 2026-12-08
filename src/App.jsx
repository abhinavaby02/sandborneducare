import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import CoursesSection from './components/CoursesSection';
import BranchesAndFootprint from './components/BranchesAndFootprint';
import CounsellingForm from './components/CounsellingForm';
import Footer from './components/Footer';
import FloatingContactBar from './components/FloatingContactBar';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function Website() {
  const [selectedCourseIndex, setSelectedCourseIndex] = useState(null);
  const { language } = useLanguage();
  const selectCourse = (index) => {
    setSelectedCourseIndex(index);
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
      <div className={`pb-[calc(4rem+env(safe-area-inset-bottom))] sm:pb-0 ${language === 'ml' ? 'ml-copy' : ''}`}>
        <Navbar />
        <main>
          <Hero />
          <ServicesSection />
          <CoursesSection onSelectCourse={selectCourse} />
          <BranchesAndFootprint />
          <CounsellingForm selectedCourseIndex={selectedCourseIndex} />
        </main>
        <Footer />
        <FloatingContactBar />
      </div>
  );
}

export default function App() {
  return <LanguageProvider><Website /></LanguageProvider>;
}

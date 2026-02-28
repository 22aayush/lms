import React from "react";
import Hero from "../../Components/student/Hero.jsx";
import Companies from "../../Components/student/Companies.jsx";
import CoursesSection from "../../Components/student/CoursesSection.jsx";
import TestimonialsSection from "../../Components/student/TestimonialsSection.jsx";
import CallToAction from "../../Components/student/CallToAction.jsx";
import Footer from "../../Components/student/Footer.jsx";

export default function Home() {
    return (
        <div className="flex flex-col items-center space-y-7 text-center">
            <Hero />
            <Companies />
            <CoursesSection />
            <TestimonialsSection />
            <CallToAction />
            <Footer />
        </div>
    )
}
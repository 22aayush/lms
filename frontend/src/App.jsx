import React from "react";
import { Route, Routes, useMatch } from "react-router-dom";
import Home from "./Pages/student/Home.jsx";
import CoursesList from "./Pages/student/CoursesList.jsx";
import CourseDetails from "./Pages/student/CourseDetails.jsx";
import MyEnrollments from "./Pages/student/MyEnrollments.jsx";
import Player from "./Pages/student/Player.jsx";
import Loading from "./Components/student/Loading.jsx";
import Educator from "./Pages/educator/Educator.jsx";
import Dashboard from "./Pages/educator/Dashboard.jsx";
import AddCourse from "./Pages/educator/AddCourse.jsx";
import MyCourses from "./Pages/educator/MyCourses.jsx";
import StudentsEnrolled from "./Pages/educator/StudentsEnrolled.jsx";
import Navbar from "./Components/student/Navbar.jsx";
import "quill/dist/quill.snow.css";

export default function App() {

  const isEducatorRoute = useMatch('/educator/*');
  return (
    <div className="text-default min-h-screen bg-white">
      {!isEducatorRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course-list" element={<CoursesList />} />
        <Route path="/course-list/:input" element={<CoursesList />} />
        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/my-enrollments" element={<MyEnrollments />} />
        <Route path="/player/:courseId" element={<Player />} />
        <Route path="/loading/:path" element={<Loading />} />

        <Route path="/educator" element={<Educator />} >
          <Route path="/educator" element={<Dashboard />} />
          <Route path="add-course" element={<AddCourse />} />
          <Route path="my-courses" element={<MyCourses />} />
          <Route path="student-enrolled" element={<StudentsEnrolled />} />
        </Route>
      </Routes>
    </div>
  );
};
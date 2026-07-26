import { Navbar } from "@/components/site/Navbar";
import CoursesPage from "@/components/site/CoursesPage";
import { Footer } from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";

const Courses = () => {
  return (
    <>
      <Navbar />
      <CoursesPage />
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Courses;
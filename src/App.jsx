import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Programs from "./components/Programs";
import Schedule from "./components/Schedule";
import Coaches from "./components/Coaches";
import Achievements from "./Achievements.jsx";
import TrialForm from "./components/TrialForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Programs />
        <Schedule />
        <Coaches />
        <Achievements />
        <TrialForm />
      </main>
      <Footer />
    </>
  );
}
import Header from "./Header";
import React from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RecievedMemos from "./components/RecievedMemos"
import Leaderboard from "./components/Leaderboard"

export default function Home() {
  return (
    <>
      <Navbar />
      <Header />
      <Hero />
      <Leaderboard />
      <RecievedMemos/>
      <Footer />
    </>
  );
}

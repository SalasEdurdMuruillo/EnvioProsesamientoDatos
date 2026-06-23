import Hero from "../components/Hero";
import ParkingForm from "../components/ParkingForm";
import ResultCard from "../components/ResultCard";
import StatsCards from "../components/StatsCards";

export default function Home() {

  return (
    <>
      <Hero />

      <StatsCards />

      <div className="grid">

        <ParkingForm />

        <ResultCard />

      </div>
    </>
  );
}
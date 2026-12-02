import Link from "next/link";

export default function Home() {
  return ( 
    <section className="banner">
      <h1>Welcome to TravelHub</h1>
      
      <p>Discover your next favorite destination with us</p>
      <Link href="/destinations" className="button">Explore Destinations</Link>
    </section>
  )

}
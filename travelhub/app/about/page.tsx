import Link from "next/link";

export default function About() {
    return (
        <section className="about">
            <h1>About TravelHub</h1>
            <p>TravelHub is your ultimate travel companion, providing you with the best destinations, travel tips, and guides to make your journeys unforgettable.</p>
            <Link href="/" className="button">Back to Home</Link>
        </section>
    )
}
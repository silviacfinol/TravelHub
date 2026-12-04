import {getDestinations} from "../lib/destinations";

export const revalidate = 0;

export default async function Destinations() {
    const destinations = await getDestinations();

    return (
        <section>
            <h1>Explore our destinations</h1>
            <div className="destinations-grid">
                {destinations.map((destination) => (
                    <article className="destination-card" key={destination.id}>
                        <h3>{destination.name}</h3>
                        <p>{destination.country}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}
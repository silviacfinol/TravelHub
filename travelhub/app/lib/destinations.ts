export type Destinations = {
    id: number;
    name: string;
    country: string;
};

const destinations: Destinations[]= [
    { id: 1, name: "Paris", country: "France"},
    { id: 2, name: "Rome", country: "Italy"},
    { id: 3, name: "Tokyo", country: "Japan"},
    { id: 4, name: "Madrid", country: "Spain"},
    { id: 5, name: "Lisbon", country: "Portugal"},
    { id: 6, name: "London", country: "United Kingdom"}
];

function wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    })
}

export async function getDestinations(): Promise<Destinations[]> {
    await wait(800);
    return destinations;
}
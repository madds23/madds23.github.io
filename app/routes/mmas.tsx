import type { Route } from "./+types/mmas";
import { Navbar } from "~/components/navbar";
import { Footer } from "~/components/footer";
import { MusicList } from "~/components/music-list";
import { PillLink } from "~/components/pill-link";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Madds Music Awards | Music by Madds" },
        { name: "description", content: "The first annual Madds Music Awards, streamed December 18, 2026 at 7 p.m. MST. Nominees, event streaming, and show itinerary." },
        { property: "og:image", content: "https://musicbymadds.com/mmas_stream.webp" },
    ];
}

/** The livestream does not exist until the stream is created on December 16, 2026. */
const STREAM_URL = "https://youtube.com/@musicbymadds_podcast";

const CATEGORIES = [
    {
        name: "Best Album Art",
        headerImg: "/header_best_album_art.webp",
        headerWidth: "max-w-[415px]",
        nominees: [
            "Make it Out Alive - The Arcadian Wild",
            "My Reckless Abandon - Bella Kay",
            "Wishbone (Deluxe) - Conan Gray",
            "The Crux - Djo",
            "The Places You’ll Go - Wake the Shore",
            "The Great Divide - Noah Kahan",
        ],
    },
    {
        name: "Best Deluxe Album",
        headerImg: "/header_best_deluxe_album.webp",
        headerWidth: "max-w-[501px]",
        nominees: [
            "Whirlwind (Deluxe) - Lainey Wilson",
            "Wishbone (Deluxe) - Conan Gray",
            "THAT’S SHOWBIZ BABY! THE ENCORE - JADE",
            "The Great Divide: The Last of the Bugs - Noah Kahan",
            "The Great Impersonator (Deluxe) - Halsey",
        ],
    },
    {
        name: "Best Breakthrough Artist",
        headerImg: "/header_best_breakthrough_artist.webp",
        headerWidth: "max-w-[510px]",
        nominees: [
            "Ella Langley",
            "Ian Elliot",
            "Audrey Hobert",
            "Sadie Jean",
            "Bella Kay",
            "Dev Lemons",
            "Wake the Shore",
            "Holly Humberstone",
        ],
    },
    {
        name: "Song of the Year",
        headerImg: "/header_song_of_the_year.webp",
        headerWidth: "max-w-[433px]",
        nominees: [
            "Rubber Band Man - Mumford & Sons with Hozier",
            "silent treatment - Freya Skye",
            "No One Loves Like You - Joshua Bassett",
            "Moths - Conan Gray",
            "The Cure - Olivia Rodrigo",
            "The Places You’ll Go - Wake the Shore",
            "COMING OF AGE - METTE",
            "All Them Horses - Noah Kahan",
        ],
    },
    {
        name: "Record of the Year",
        headerImg: "/header_record_of_the_year.webp",
        headerWidth: "max-w-[489px]",
        nominees: [
            "Choosin’ Texas - Ella Langley",
            "Service Receipt - ROLE MODEL",
            "stupid song - Olivia Rodrigo",
            "eat the pavement - Dev Lemons",
            "WHERE IS MY HUSBAND! - RAYE",
            "I Still Miss You - Sarah Nimmo",
            "End of August - Noah Kahan",
            "Headed North - Noah Kahan",
        ],
    },
    {
        name: "Album of the Year",
        headerImg: "/header_album_of_the_year.webp",
        headerWidth: "max-w-[481px]",
        nominees: [
            "Dandelion - Ella Langley",
            "Big Disgrace - Haute & Freddy",
            "The Great Divide - Noah Kahan",
            "you seem pretty sad for a girl so in love - Olivia Rodrigo",
            "THIS MUSIC MAY CONTAIN HOPE - RAYE",
            "THAT’S SHOWBIZ BABY! - JADE",
            "Gentleman - Towa Bird",
            "Easier - Joshua Bassett",
        ],
    },
];

const ITINERARY = [
    "Welcome",
    "Best Album Art",
    "Best Deluxe Album",
    "Episode Topic Announcement (Dec 29-Jan 26)",
    "Best Breakthrough Artist",
    "Song of the Year",
    "Record of the Year",
    "Episode Topic Announcement",
    "Album of the Year",
    "Farewell and Streaming Information",
];

export default function Mmas() {
    return <>
        <Navbar />
        <MmasBody />
        <Footer />
    </>
}

function MmasBody() {
    return <main className="bg-white p-4 md:p-10 text-left text-red-950 text-lg md:text-2xl font-medium lg:px-16 xl:px-28">
        <h1 className="sr-only">Madds Music Awards</h1>

        <section className="flex flex-col md:flex-row items-center gap-6 md:gap-10 py-4">
            <div className="w-full md:basis-1/2">
                <img src="/mmas_logo.webp" alt="Madds Music Awards, presented by The Music by Madds Podcast" className="mx-auto max-h-[440px] w-auto max-w-full" />
            </div>
            <div className="md:basis-1/2 space-y-6">
                <p>On December 18<sup>th</sup>, we’re starting a new chapter of the Music by Madds Podcast: the first annual Madds Music Awards.</p>
                <p>Read more about the nominees, event streaming, and event itinerary below.</p>
            </div>
        </section>

        <section className="mt-8 mb-12 md:mt-12 md:mb-16 md:flex md:flex-row md:items-center md:justify-center md:gap-4 md:bg-madds-awards-pink md:rounded-lg md:px-10 md:py-8 flex flex-col-reverse items-center gap-6">
            <div className="flex flex-col items-center gap-3 text-center">
                <p className="text-base md:text-lg">Stream the live show</p>
                <p className="text-2xl md:text-3xl font-bold leading-tight">
                    December 18, 2026<br />7 p.m. MST
                </p>
                <PillLink href={STREAM_URL}>Link Live Dec 16</PillLink>
            </div>
            <img src="/mmas_stream.webp" alt="Madds Music Awards, presented by The Music by Madds Podcast" className="max-h-[340px] w-auto max-w-full" />
        </section>

        <section className="pt-0 pb-10 md:pb-16">
            <h2>
                <img src="/the_nominees.webp" alt="The Nominees" className="mx-auto w-full max-w-[667px]" />
            </h2>
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-12 mt-10">
                {CATEGORIES.map((category) => (
                    <div key={category.name}>
                        <h3 className="mb-4">
                            <img src={category.headerImg} alt={category.name} className={`mx-auto w-full ${category.headerWidth}`} />
                        </h3>
                        <MusicList items={category.nominees} />
                    </div>
                ))}
            </div>
        </section>

        <section className="flex flex-col md:flex-row items-center gap-6 md:gap-10 py-10 md:py-16">
            <div className="md:basis-1/2 text-center">
                <h2>
                    <img src="/show_itinerary.webp" alt="Show Itinerary" className="mx-auto w-full max-w-[530px]" />
                </h2>
                <p className="mt-6 leading-snug">December 18, 2026<br />7 p.m. MST</p>
            </div>
            <div className="md:basis-1/2">
                <MusicList items={ITINERARY} />
            </div>
        </section>

        <p className="text-center text-base md:text-lg pb-12">show is expected to run approximately 30 mins.</p>
    </main>
}

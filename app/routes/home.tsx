import type { Route } from "./+types/home";
import { Navbar } from "~/components/navbar";
import { Hero } from "~/components/hero";
import { Footer } from "~/components/footer";
import { SideBySide } from "~/components/sidebysideimg";
import { PillLink } from "~/components/pill-link";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Music by Madds" },
        { name: "description", content: "Welcome to the Music by Madds Podcast!" },
    ];
}

export default function Home() {
    return <>
        <Navbar />
        <Hero />
        <HomeBody />
        <Footer />
    </>
}

function HomeBody() {
    return <main className="bg-white p-4 md:p-10 text-left text-red-950 text-2xl font-medium lg:px-16 xl:px-28">
        <div className="flex flex-col md:flex-row gap-4 p-4">
            <div className="m-4 flex justify-center items-center basis-1/2">
                <img src="/mmas_logo.webp" alt="Madds Music Awards, presented by The Music by Madds Podcast" className="mx-auto max-h-[440px] w-auto max-w-full" />
            </div>
            <div className="justify-center flex flex-col p-4 basis-1/2">
                <div className="px-8 py-4 space-y-4">
                    <p>On December 18<sup>th</sup>, we’re starting a new chapter of the Music by Madds Podcast: the first annual Madds Music Awards.</p>
                    <p>Read more about the nominees, event streaming, and event itinerary on the event page. Use the link below to find the page.</p>
                </div>
                <PillLink href="/mmas">Read More</PillLink>
            </div>
        </div>
        <SideBySide headerImgSrc="/press_play.png" textContent="Whether you're a casual listener or a vinyl obsessive, press play and discover something new with me on The Music by Madds Podcast. Want to hear about pop? We've got it. Want to learn more about classical music? We've got it. Need..." imgSrc="/home1.webp" imgSide="right" >
            <PillLink href="/listen">Read More</PillLink>
        </SideBySide>
        <SideBySide headerImgSrc="/meet_madds.png" textContent="Hi! I’m Madds, your (hopefully) new favorite podcast host. I recently finished my Bachelor’s of Arts in Music and have studied music for nearly 16 years! This podcast began as a senior project in my very last semester, but..." imgSrc="/madds1.webp" imgSide="left" >
            <PillLink href="/about">Read More</PillLink>
        </SideBySide>
    </main>
}

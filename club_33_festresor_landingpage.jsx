import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Users, Sparkles, ShieldCheck, ArrowRight, Sailboat, Music2, Martini, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Byt ut bildvägarna om du exporterar sidan till egen miljö.
// I ChatGPT-preview kan dessa behöva ersättas med importerade assets.
const LOGO_SRC = "/mnt/data/Club (1).png";
const HERO_SRC = "/mnt/data/4225a1fb-2b6b-4a70-9e07-062969a98d85.png";

const trips = [
  {
    destination: "Ayia Napa",
    date: "12–18 juni",
    price: "fr. 8 990 kr",
    tag: "Bestseller",
    vibe: "Beach clubs, båtparty och sena nätter",
  },
  {
    destination: "Ibiza",
    date: "4–10 juli",
    price: "fr. 12 490 kr",
    tag: "Premium",
    vibe: "VIP-känsla, rooftops och ikoniska klubbar",
  },
  {
    destination: "Split",
    date: "21–27 augusti",
    price: "fr. 9 790 kr",
    tag: "Sommarfinal",
    vibe: "Kristallklart hav, dagsfester och yacht vibes",
  },
];

function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/75 px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm backdrop-blur">
      <Sparkles className="h-4 w-4 text-pink-500" />
      {children}
    </span>
  );
}

export default function Club33LandingPage() {
  const [selectedTrip, setSelectedTrip] = useState("Ayia Napa");
  const [guests, setGuests] = useState("2 personer");

  const activeTrip = useMemo(() => trips.find((trip) => trip.destination === selectedTrip) || trips[0], [selectedTrip]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf5] text-neutral-950">
      <section className="relative min-h-screen">
        <div className="absolute inset-0">
          <img src={HERO_SRC} alt="Festresa med båt på turkost hav" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-[#fffdf5]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,235,59,0.28),transparent_34%),radial-gradient(circle_at_85%_35%,rgba(255,64,169,0.30),transparent_28%)]" />
        </div>

        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/85 p-2 shadow-xl backdrop-blur-md">
              <img src={LOGO_SRC} alt="Club 33" className="h-14 w-24 object-contain" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-white drop-shadow">Festresor 23–33</p>
              <p className="text-xs text-white/85">Kuraterade resor för vuxna partygäng</p>
            </div>
          </div>

          <div className="hidden items-center gap-7 rounded-full bg-white/15 px-6 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md md:flex">
            <a href="#resor" className="hover:text-yellow-200">Resor</a>
            <a href="#upplagg" className="hover:text-yellow-200">Upplägg</a>
            <a href="#boka" className="hover:text-yellow-200">Boka</a>
          </div>

          <Button className="rounded-full bg-[#ff4fb3] px-6 py-6 font-bold text-white shadow-xl shadow-pink-700/20 hover:bg-[#f938a5]">
            Boka plats
          </Button>
        </nav>

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-110px)] max-w-7xl items-center gap-10 px-6 pb-20 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Badge>Sommarens mest sociala resor</Badge>
            <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[0.95] tracking-tight text-white drop-shadow-2xl md:text-7xl lg:text-8xl">
              Festresor för dig som är klar med kaosresorna.
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-medium leading-8 text-white/90 drop-shadow md:text-xl">
              Club 33 skapar stilrena partyresor för åldrarna 23–33: snygga hotell, dagsfester, båtparty, klubbkvällar och ett gäng som faktiskt matchar din nivå.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button className="group rounded-full bg-[#ffeb3b] px-8 py-7 text-base font-black text-neutral-950 shadow-2xl shadow-yellow-900/20 hover:bg-yellow-300">
                Se kommande resor
                <ArrowRight className="ml-2 h-5 w-5 transition group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" className="rounded-full border-white/40 bg-white/10 px-8 py-7 text-base font-bold text-white backdrop-blur-md hover:bg-white/20 hover:text-white">
                Så funkar det
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.15 }} id="boka" className="rounded-[2rem] border border-white/30 bg-white/85 p-5 shadow-2xl backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-neutral-950 p-6 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#ffeb3b]">Snabb bokning</p>
              <h2 className="mt-3 text-3xl font-black">Säkra din plats</h2>
              <p className="mt-2 text-sm leading-6 text-white/70">Välj resa och skicka en intresseanmälan. Vi återkommer med paket, hotell och betalningsupplägg.</p>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-neutral-700">Destination</span>
                <select value={selectedTrip} onChange={(event) => setSelectedTrip(event.target.value)} className="w-full rounded-2xl border border-neutral-200 bg-white px-5 py-4 font-bold outline-none ring-pink-300 transition focus:ring-4">
                  {trips.map((trip) => (
                    <option key={trip.destination}>{trip.destination}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-bold text-neutral-700">Antal resenärer</span>
                <select value={guests} onChange={(event) => setGuests(event.target.value)} className="w-full rounded-2xl border border-neutral-200 bg-white px-5 py-4 font-bold outline-none ring-pink-300 transition focus:ring-4">
                  <option>1 person</option>
                  <option>2 personer</option>
                  <option>3 personer</option>
                  <option>4+ personer</option>
                </select>
              </label>

              <div className="rounded-3xl bg-[#fff3fb] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-pink-600">Vald resa</p>
                    <h3 className="mt-1 text-2xl font-black">{activeTrip.destination}</h3>
                    <p className="mt-1 text-sm text-neutral-600">{activeTrip.date} · {guests}</p>
                  </div>
                  <p className="rounded-full bg-[#ffeb3b] px-4 py-2 text-sm font-black">{activeTrip.price}</p>
                </div>
              </div>

              <Button className="w-full rounded-2xl bg-[#ff4fb3] py-7 text-base font-black text-white shadow-xl shadow-pink-600/20 hover:bg-[#f938a5]">
                Skicka bokningsförfrågan
              </Button>
              <p className="text-center text-xs font-medium text-neutral-500">Ingen betalning nu. Bara en förfrågan.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="upplagg" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-5 md:grid-cols-4">
          {[
            [Sailboat, "Båtparty", "Dagsfest på havet med DJ, badstopp och Club 33-vibe."],
            [Music2, "Klubbkvällar", "Utvalda venues, bordsmöjligheter och smidig entré."],
            [Martini, "Socialt upplägg", "Resor för 23–33 där gruppen känns rätt från start."],
            [ShieldCheck, "Trygg bokning", "Tydlig info, seriös planering och support hela vägen."],
          ].map(([Icon, title, text]) => (
            <Card key={title} className="rounded-[2rem] border-0 bg-white shadow-xl shadow-neutral-200/70">
              <CardContent className="p-7">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ffeb3b]">
                  <Icon className="h-7 w-7 text-neutral-950" />
                </div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="resor" className="bg-neutral-950 px-6 py-20 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-bold uppercase tracking-[0.25em] text-[#ff4fb3]">Kommande släpp</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">Resor med rätt folk, rätt hotell, rätt nätter.</h2>
            </div>
            <p className="max-w-md leading-7 text-white/65">Varje resa är byggd för att kännas premium utan att bli stel. Sol, fest och struktur — inte charterpanik i flipflops.</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {trips.map((trip) => (
              <motion.div key={trip.destination} whileHover={{ y: -6 }} className="rounded-[2rem] bg-white p-4 text-neutral-950 shadow-2xl">
                <div className="rounded-[1.5rem] bg-gradient-to-br from-[#ffeb3b] via-[#fff7a6] to-[#ff4fb3] p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-wider">{trip.tag}</span>
                    <Star className="h-6 w-6 fill-neutral-950" />
                  </div>
                  <h3 className="mt-16 text-4xl font-black">{trip.destination}</h3>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-3 text-sm font-bold text-neutral-600">
                    <CalendarDays className="h-4 w-4 text-pink-500" /> {trip.date}
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-sm font-bold text-neutral-600">
                    <Users className="h-4 w-4 text-pink-500" /> Ålder 23–33
                  </div>
                  <p className="mt-5 min-h-14 leading-7 text-neutral-700">{trip.vibe}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-2xl font-black">{trip.price}</p>
                    <Button className="rounded-full bg-neutral-950 px-5 font-bold hover:bg-neutral-800">Välj</Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
        <div className="rounded-[2rem] bg-[#ff4fb3] p-8 text-white shadow-2xl shadow-pink-200">
          <p className="font-bold uppercase tracking-[0.25em] text-yellow-200">Club 33</p>
          <h2 className="mt-4 text-4xl font-black leading-tight">Inte en ungdomsresa. Inte en stel lyxresa. Något bättre.</h2>
          <p className="mt-5 leading-8 text-white/90">Vi riktar oss till dig som vill ha energi, snygga miljöer och riktigt bra kvällar — men med en mer vuxen känsla.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            [MapPin, "Utvalda destinationer", "Vi väljer platser där strand, nattliv och hotell håller nivån."],
            [Users, "Rätt målgrupp", "Åldersspannet 23–33 gör att resan känns mer socialt träffsäker."],
            [CalendarDays, "Färdigt schema", "Du slipper planera. Vi sätter upplägget, du dyker upp."],
            [Sparkles, "Premiumkänsla", "Färg, musik, hav och styling som känns Club 33 hela vägen."],
          ].map(([Icon, title, text]) => (
            <div key={title} className="rounded-[2rem] bg-white p-7 shadow-xl shadow-neutral-200/70">
              <Icon className="h-7 w-7 text-[#ff4fb3]" />
              <h3 className="mt-5 text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-neutral-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-neutral-200 bg-white px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-4">
            <img src={LOGO_SRC} alt="Club 33" className="h-12 w-24 object-contain" />
            <p className="text-sm font-semibold text-neutral-500">© 2026 Club 33. Festresor för 23–33.</p>
          </div>
          <Button className="rounded-full bg-[#ffeb3b] px-7 py-6 font-black text-neutral-950 hover:bg-yellow-300">
            Starta bokning
          </Button>
        </div>
      </footer>
    </main>
  );
}

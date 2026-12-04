import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Approach } from "@/components/sections/Approach";
import { Biology } from "@/components/sections/Biology";
import { MemberApp } from "@/components/sections/MemberApp";
import { Membership } from "@/components/sections/Membership";
import { Purpose } from "@/components/sections/Purpose";
import { Faq } from "@/components/sections/Faq";
import { Join } from "@/components/sections/Join";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <Approach />
      <Biology />
      <MemberApp />
      <Membership />
      <Purpose />
      <Faq />
      <Join />
    </main>
  );
}

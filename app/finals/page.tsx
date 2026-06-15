"use client";

import { Image } from "@heroui/react";
import { Input } from "@heroui/react";

import { title, subtitle } from "@/components/primitives";

export function Basic() {
  return (
    <Input
      aria-label="Your Thoughts"
      className="w-64"
      placeholder="Your Thoughts"
    />
  );
}

export default function FinalsPage() {
  return (
    <div>
      <span className={title()}>Spider-Man Across the Spider-Verse</span>
      <Image
        alt="Movie title"
        src="https://images.fandango.com/images/fandangoblog/SV2_EWK_900_7.jpg"
        width={300}
      />
      <span className={subtitle({ class: "mt-4" })}>Characters</span>
      <Image
        alt="Miles Morales"
        src="https://thfvnext.bing.com/th/id/OIP.PjlXpISKX02Y9MVKuc4zZwHaEK?cb=thfvnextfalcon2&rs=1&pid=ImgDetMain&o=7&rm=3"
        width={300}
      />
      <span>This is Miles Morales, he is the protagonist of the movie.</span>
      <Image
        alt="Spot"
        src="https://static0.cbrimages.com/wordpress/wp-content/uploads/2022/06/spider-man-across-the-spider-verse.jpg?w=1200&h=675&fit=crop"
        width={300}
      />
      <span>This is Spot, he is one of the antagonist of the movie</span>
      <Image
        alt="Miguel O'Hara"
        src="https://static1.moviewebimages.com/wordpress/wp-content/uploads/2023/06/miguel-o-hara-2.jpg"
        width={300}
      />
      <span>
        This is Miguel O&apos;Hara, he is one of the antagonist of the movie
      </span>
      <span className={subtitle({ class: "mt-4" })}>Plot</span>
      <span>
        This movie is the sequel to the first movie Spider-Man Into the
        Spider-Verse. In the end of the first movie the King Pin&apos;s collider
        explodes which turns an ordinary scientist Dr. Oham into Spot. Spot
        holds a grudge against Miles because he is the reason the collider
        exploded and led to him turning into Spot. Spots confortation with
        Spider-Man is the call to action to the world of the Spider-Verse.{" "}
      </span>
      <span className={subtitle({ class: "mt-4" })}> Rating</span>
      <Image
        alt="Rating pic"
        src="https://th.bing.com/th/id/R.37b2d7a6b3a3371c6e2b6ca8a48c217a?rik=MhlKlWK0NTlDQw&riu=http%3a%2f%2fwww.impawards.com%2f2023%2fposters%2fspiderman_across_the_spiderverse_ver3_xxlg.jpg&ehk=S3Z6Wlzbn%2fbUZDHXlDA8HKghAp8Gm80MW156JhJzFms%3d&risl=&pid=ImgRaw&r=0"
        width={300}
      />
      <span>
        I rate this movie a 3.5 out of 5 stars because it ends the movie with a
        cliffhanger and the sequel to this movie still hasn&apos;t been
        released. The origin story of Spot was really random and was used to
        just move the story, but I really liked the design of him and the
        overall animation of the story.
      </span>
    </div>
  );
}

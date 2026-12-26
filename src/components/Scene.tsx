import type { ReactNode } from "react";
import { Photo } from "./Photo";

/** A full-width photograph carrying one thought. `children` sits over the picture. */
export function Scene({ id, photo, alt, position, title, side = "left", children }: { id: string; photo: string; alt: string; position?: string; title: string; side?: "left" | "right"; children?: ReactNode }) {
  return (
    <section className={side === "right" ? "scene scene-right" : "scene"} aria-labelledby={id}>
      <Photo name={photo} alt={alt} position={position} />
      <div className="wrap scene-in">
        <div className="scene-copy">
          <h2 id={id} className="d2">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

import type { Project } from "@/data/portfolio";
import Image from "next/image";

export default function ProjectThumb({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-bg ${large ? "h-44 md:h-56" : "h-44"}`}
    >
      <Image
        src={project.image}
        alt=""
        fill
        sizes={large ? "(max-width: 767px) 100vw, 672px" : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"}
        className="object-cover"
      />
    </div>
  );
}

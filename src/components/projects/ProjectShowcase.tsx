import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { Heading } from "@/components/typography/Heading";
import { Text } from "@/components/typography/Text";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { Reveal } from "@/components/motion/Reveal";

type ProjectShowcaseProps = {
  projects: readonly Project[];
};

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  return (
    <div className="project-showcase">
      {projects.map((project, index) => {
        const content = (
          <>
            <div className="project-showcase__visual">
              <ParallaxLayer className="project-showcase__media" depth={index === 0 ? "medium" : "subtle"}>
                <Image
                  alt={project.cover.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 760px) 100vw, (max-width: 1120px) 92vw, 1160px"
                  src={project.cover.src}
                />
              </ParallaxLayer>
            </div>
            <div className="project-showcase__body">
              <p className="project-showcase__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="project-showcase__intro">
                <p className="project-showcase__meta">
                  {project.category} / {project.year}
                </p>
                <Heading as="h3">{project.title}</Heading>
              </div>
              <Text>{project.summary}</Text>
              <span className="project-showcase__action">
                {project.status === "published" ? "Ver estudo de caso" : "Em preparação"}
              </span>
            </div>
          </>
        );

        return (
          <Reveal delay={index * 70} key={project.slug}>
            <article className={`project-showcase__item project-showcase__item--${project.status}`}>
              {project.status === "published" ? (
                <Link aria-label={`Ver estudo de caso: ${project.title}`} href={`/projetos/${project.slug}`}>
                  {content}
                </Link>
              ) : (
                content
              )}
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

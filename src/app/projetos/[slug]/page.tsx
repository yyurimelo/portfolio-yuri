import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { designSystems } from "@/components/projects/design-systems";
import { NextProject } from "@/components/projects/page/next-project";
import { ProjectDetails } from "@/components/projects/page/project-details";
import { ProjectHero } from "@/components/projects/page/project-hero";
import { ProjectMedia } from "@/components/projects/page/project-media";
import { getNextProject, getProject, projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

type Props = PageProps<"/projetos/[slug]">;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${siteConfig.name}`,
    description: project.summary,
  };
}

/**
 * The header is the shared, instantly-navigable shell; everything that depends
 * on the URL (`params`) sits behind Suspense, as Partial Prefetching expects.
 */
export default function ProjectPage({ params }: Props) {
  return (
    <>
      <SiteHeader />
      <main className="min-h-svh">
        <Suspense>
          <ProjectContent params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function ProjectContent({ params }: Pick<Props, "params">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const DesignSystem = designSystems[project.slug];

  return (
    <>
      <ProjectHero
        project={project}
        position={projects.indexOf(project) + 1}
        total={projects.length}
      />
      <ProjectMedia media={project.media} />
      {DesignSystem && <DesignSystem />}
      <ProjectDetails project={project} />
      <NextProject project={getNextProject(project.slug)} />
    </>
  );
}

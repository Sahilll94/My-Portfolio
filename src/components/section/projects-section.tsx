import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;
const PROJECT_CATEGORY_ORDER = [
    "Full-stack Products",
    "AI & Machine Learning",
    "Developer Tools",
    "Community & Leadership",
] as const;

function optionalString(value: unknown) {
    return typeof value === "string" ? value : undefined;
}

export default function ProjectsSection() {
    return (
        <div>
            <div className="flex min-h-0 flex-col gap-y-8">
                <div className="flex flex-col gap-y-4 items-center justify-center">
                    <div className="flex items-center w-full">
                        <div
                            className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent"

                        />
                        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                            <span className="text-background text-sm font-medium">My Projects</span>
                        </div>
                        <div
                            className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent"

                        />
                    </div>
                    <div className="flex flex-col gap-y-3 items-center justify-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Check out my latest work</h2>
                        <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
                            A selection of products, tools, and experiments built across
                            full-stack engineering, AI, machine learning, and developer
                            communities.
                        </p>
                    </div>
                </div>
                <div className="mx-auto flex w-full max-w-[900px] flex-col gap-10">
                    {PROJECT_CATEGORY_ORDER.map((category, categoryId) => {
                        const projects = DATA.projects.filter((project) => project.category === category);

                        if (projects.length === 0) return null;

                        return (
                            <section key={category} aria-labelledby={`project-category-${categoryId}`}>
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="h-px flex-1 bg-border/70" />
                                    <h3
                                        id={`project-category-${categoryId}`}
                                        className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground"
                                    >
                                        {category}
                                    </h3>
                                    <div className="h-px flex-1 bg-border/70" />
                                </div>
                                <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2">
                                    {projects.map((project, projectId) => (
                                        <BlurFade
                                            key={project.title}
                                            delay={BLUR_FADE_DELAY * 12 + categoryId * 0.08 + projectId * 0.05}
                                            className="h-full"
                                        >
                                            <ProjectCard
                                                href={project.href}
                                                title={project.title}
                                                description={project.description}
                                                dates={optionalString("dates" in project ? project.dates : undefined)}
                                                tags={project.technologies}
                                                image={optionalString("image" in project ? project.image : undefined)}
                                                video={optionalString("video" in project ? project.video : undefined)}
                                                links={project.links}
                                            />
                                        </BlurFade>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}


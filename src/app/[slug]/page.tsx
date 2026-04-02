import { notFound } from "next/navigation";
import { Suspense } from "react";
import { env } from "@/config/env";
import { getProjectBySlug } from "@/features/project/api/get-project-by-slug";
import APIUrl from "@/features/project/components/api-url";

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

export default async function Page({ params }: Props) {
    return (
        <Suspense fallback="...loading">
            <Dashboard params={params} />
        </Suspense>
    );
}

async function Dashboard({ params }: Props) {
    const { slug } = await params;

    const project = await getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const apiEndpoint = `${env.NEXT_PUBLIC_URL}/api/${project.slug}`;
    const apiEndpointDisplay = `/api/${project.slug}`;

    return (
        <div>
            <div className="border-b-2 flex">
                <div className="text-2xl font-mono font-medium p-4 flex gap-2 items-end leading-none border-r-2">
                    <span className="uppercase text-xs">Project</span>
                    <span>{project.slug}</span>
                </div>

                <div className="text-2xl font-mono font-medium p-4 flex gap-2 items-end leading-none border-r-2">
                    <span className="uppercase text-xs">Endpoint</span>
                    <APIUrl value={apiEndpoint} slug={apiEndpointDisplay} />
                </div>
            </div>
        </div>
    );
}

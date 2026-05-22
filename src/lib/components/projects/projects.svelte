<script lang="ts">
    import { Item } from "$lib/components/ui/command";
    import ChevronRight from "@lucide/svelte/icons/chevron-right";
    import { portfolioConfig } from "$lib/portfolio.config";

    export type TechDetail = {
        tech: string;
        purpose: string;
        results: string;
    };

    export type Project = {
        name: string;
        description: string;
        date: string;
        link?: string;
        github?: string;
        techStack: TechDetail[];
    };

    let {
        saveViewStateAndSelectProject,
    } = $props<{
        saveViewStateAndSelectProject: (project: Project) => void;
    }>();

    const projects: Project[] = portfolioConfig.projects;

</script>

{#each projects as project, index (project.name)}
    <Item
        value={`pos=${index}-${project.name}`}
        keywords={["projects", "project"]}
        class="group flex items-center justify-between gap-2 w-full hover:cursor-pointer"
        onSelect={() => saveViewStateAndSelectProject(project)}
    >
        <!-- THIS SPECIFICALLY SHOULD BE ITEMS-CENTER NOT BASELINE -->
        <div class="flex items-center gap-2">
            <div
                class="flex items-center gap-2 truncate max-w-48 sm:max-w-none"
            >
                {project.name}
            </div>
        </div>
        <p
            class="flex flex-row items-center gap-2 text-muted-foreground text-xs"
        >
            {project.date}
            <ChevronRight class="size-4 text-amber-500 transition-transform group-hover:translate-x-1 group-hover:scale-110"/>
        </p>
    </Item>
{/each}

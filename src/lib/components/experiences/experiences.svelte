<script lang="ts">
    import { Item } from "$lib/components/ui/command"
    import * as Avatar from "$lib/components/ui/avatar/index.js";
    import ChevronRight from "@lucide/svelte/icons/chevron-right";
    import { portfolioConfig } from "$lib/portfolio.config";
    
    import type { Component } from "svelte";

    export type Experience = {
        company: string;
        title: string;
        hiddenKeywords?: string[];
        date: string;
        logoPath?: string;
        logoComponent?: Component;
        summary: string[];
    }

    let {
        saveViewStateAndSelectExperience,
    } = $props<{
        saveViewStateAndSelectExperience: (experience: Experience) => void;
    }>();

    const experiences: Experience[] = portfolioConfig.experiences;
</script>

{#each experiences as experience, index}
    <Item
        value={`pos=${index}-${experience.company}-${experience.title}`}
        keywords={["career", "experiences", "experience", "work", "job"].concat(experience.hiddenKeywords || [])}
        class="group flex items-center justify-between gap-2 w-full hover:cursor-pointer"
        onSelect={() => saveViewStateAndSelectExperience(experience)}
    >
        <div class="flex items-center gap-2 min-w-0 flex-1">
            <Avatar.Root class="size-4 rounded-none" loadingStatus={experience.logoPath || experience.logoComponent ? "loaded" : "error"}>
                {#if experience.logoPath}
                    <Avatar.Image
                        src={experience.logoPath}
                        alt={experience.company}
                    />
                {:else if experience.logoComponent}
                    <experience.logoComponent class="block size-4 text-muted-foreground" />
                {:else}
                    <Avatar.Fallback class="text-[10px] leading-none font-bold bg-muted rounded-sm flex items-center justify-center size-4 text-muted-foreground border">
                        {experience.company[0].toUpperCase()}
                    </Avatar.Fallback>
                {/if}
            </Avatar.Root>
            <div class="flex items-center gap-2 truncate">
                <span>{experience.company}</span>
                <span class="text-muted-foreground text-xs truncate">/ {experience.title}</span>
            </div>
        </div>
        <p class="flex flex-row items-center gap-2 text-xs text-muted-foreground max-w-36 sm:max-w-none truncate">
            {experience.date}
            <ChevronRight class="size-4 text-amber-500 transition-transform group-hover:translate-x-1 group-hover:scale-110"/>
        </p>
    </Item>
{/each}

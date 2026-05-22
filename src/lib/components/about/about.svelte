<script>
    import { Item } from "$lib/components/ui/command";
    import * as Avatar from "$lib/components/ui/avatar/index.js";
    import { portfolioConfig } from "$lib/portfolio.config";

    let { nowPlaying, hasError } = $props();
</script>

<Item
    class="flex flex-row gap-2 items-center justify-between"
    value='pos=1-whoami'
    keywords={portfolioConfig.bioKeywords}
>
    <div class="flex flex-row gap-2 items-center">
        <Avatar.Root class="size-16 sm:size-20 border" loadingStatus="loaded">
            {#if portfolioConfig.avatarURL}
                <Avatar.Image
                    src={portfolioConfig.avatarURL}
                    alt={portfolioConfig.name}
                />
            {/if}
            <Avatar.Fallback>{portfolioConfig.fallbackInitials}</Avatar.Fallback>
        </Avatar.Root>
        <div class="flex flex-col items-start gap-1 truncate">
            <span>{portfolioConfig.name.toLowerCase()}</span>
            {#if portfolioConfig.altName}
                <span class="text-muted-foreground text-xs font-sans truncate">{portfolioConfig.altName.toLowerCase()}</span>
            {/if}
        </div>
    </div>
    <div class="text-xs min-w-0 max-w-[50%] flex flex-col items-end">
        {#if nowPlaying && nowPlaying.isPlaying}
            <div class="flex flex-col items-end gap-1 w-full min-w-0">
                <span class="text-muted-foreground text-xs text-right w-full">now playing</span>
                <a href={nowPlaying.songURL} target="_blank" rel="noopener noreferrer" class="flex flex-col items-end w-full gap-1 hover:underline min-w-0">
                    <Avatar.Root class="size-8 sm:size-12 rounded-sm border shrink-0">
                        <Avatar.Image
                            src={nowPlaying.albumImageURL}
                            alt={nowPlaying.album}
                        />
                        <Avatar.Fallback>♪</Avatar.Fallback>
                    </Avatar.Root>
                    <div class="flex items-center justify-end gap-2 w-full min-w-0">
                        <span class="truncate">{nowPlaying.title}</span>
                        <span class="text-muted-foreground text-xs truncate shrink-0">/ {nowPlaying.artist}</span>
                    </div>
                </a>
            </div>
        {:else if hasError}
            <div class="flex flex-col items-end gap-1 max-w-32 sm:max-w-none text-xs text-muted-foreground truncate">
                <span>bruh r u srs</span>
                <span>spotify api error</span>
            </div>
        {:else}
            <div class="flex flex-col items-end gap-1 max-w-32 sm:max-w-none text-xs text-muted-foreground truncate">
                <span>now playing</span>
                <span>nothing</span>
            </div>
        {/if}
    </div>
</Item>
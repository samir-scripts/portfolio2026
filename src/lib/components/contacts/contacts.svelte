<script lang=ts>
    import { LinkItem } from "$lib/components/ui/command"
    import { portfolioConfig } from "$lib/portfolio.config";

    import SignalZero from "@lucide/svelte/icons/signal-zero";
    import SignalLow from "@lucide/svelte/icons/signal-low";
    import SignalMedium from "@lucide/svelte/icons/signal-medium";
    import SignalHigh from "@lucide/svelte/icons/signal-high";

    import type { Component } from "svelte";

    type Contact = {
        type: string;
        value: string;
        href: string;
        prefIcon: Component;
    }

    const prefIconMap = {
        zero: SignalZero,
        low: SignalLow,
        medium: SignalMedium,
        high: SignalHigh
    };

    const contacts: Contact[] = portfolioConfig.contacts.map(c => ({
        type: c.type,
        value: c.value,
        href: c.href,
        prefIcon: prefIconMap[c.pref] || SignalZero
    }));
    
</script>

{#each contacts as contact, index}
    <LinkItem
        href={contact.href}
        target="_blank"
        rel="noopener noreferrer"
        value={`pos=${index}-${contact.type}-${contact.value}`}
        keywords={["contacts", "contact", "call", "speak", "message", "connect", "reach", "social"]}
        class="flex items-center justify-between gap-2 w-full hover:cursor-pointer"
    >
        <div class="flex items-center gap-2 min-w-0 flex-1">
            <div class="flex items-center gap-2 min-w-0">
                <span>{contact.type}</span>
                <span class="text-muted-foreground text-xs truncate">/ {contact.value}</span>
            </div>
        </div>
        <span class="flex flex-row items-center gap-2 text-muted-foreground text-xs">
            pref:
            <contact.prefIcon class="text-amber-500 size-4" />
        </span>
    </LinkItem>
{/each}
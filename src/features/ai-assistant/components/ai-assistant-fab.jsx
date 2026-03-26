import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Sparkles, X } from 'lucide-react';
import { AiAssistantSheet } from './ai-assistant-sheet';
import { cn } from "@/lib/utils";

export function AiAssistantFab() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
                {/* Notification Badge / Teaser (optional, simulated for now) */}
                <Button
                    onClick={() => setOpen(!open)}
                    size="icon"
                    className={cn(
                        "h-14 w-14 rounded-full shadow-prominent transition-all duration-300 hover:scale-105 active:scale-95",
                        open
                            ? "bg-muted hover:bg-muted/80 text-foreground rotate-90"
                            : "bg-brand-navy hover:bg-brand-navy-dark text-white shadow-brand-navy/30"
                    )}
                >
                    {open ? <X size={24} /> : <Sparkles size={24} />}
                </Button>
            </div>

            <AiAssistantSheet open={open} onOpenChange={setOpen} />
        </>
    );
}

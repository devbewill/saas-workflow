import React from 'react';
import { Inbox } from 'lucide-react';

/**
 * EmptyState — Placeholder for empty lists and sections.
 */
export function EmptyState({ icon: Icon = Inbox, title = 'Nessun dato', description }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <Icon size={48} className="text-muted-foreground/40 mb-6" />
            <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
            {description && <p className="text-sm text-muted-foreground max-w-sm">{description}</p>}
        </div>
    );
}

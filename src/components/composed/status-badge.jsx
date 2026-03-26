import React from 'react';
import { cn } from '@/lib/utils';

/**
 * StatusBadge — Semantic badge per workflow states e document statuses.
 * Usa HD alert color utilities per consistency con design system.
 */

const STATUS_STYLES = {
    // Success states
    'Validato': { bg: 'bg-alert-success/10', text: 'text-alert-success', border: 'border-alert-success/30' },
    'attivo': { bg: 'bg-alert-success/10', text: 'text-alert-success', border: 'border-alert-success/30' },
    'paid': { bg: 'bg-alert-success/10', text: 'text-alert-success', border: 'border-alert-success/30' },
    'Approvato': { bg: 'bg-alert-success/10', text: 'text-alert-success', border: 'border-alert-success/30' },

    // Warning states
    'Da validare': { bg: 'bg-alert-warning/10', text: 'text-alert-warning', border: 'border-alert-warning/30' },
    'in_attesa': { bg: 'bg-alert-warning/10', text: 'text-alert-warning', border: 'border-alert-warning/30' },
    'pending': { bg: 'bg-alert-warning/10', text: 'text-alert-warning', border: 'border-alert-warning/30' },
    'In Attesa': { bg: 'bg-alert-warning/10', text: 'text-alert-warning', border: 'border-alert-warning/30' },

    // Error states
    'Da caricare': { bg: 'bg-destructive/10', text: 'text-destructive', border: 'border-destructive/30' },
    'da_attivare': { bg: 'bg-destructive/10', text: 'text-destructive', border: 'border-destructive/30' },
    'Rifiutato': { bg: 'bg-destructive/10', text: 'text-destructive', border: 'border-destructive/30' },

    // Info states
    'In Corso': { bg: 'bg-alert-info/10', text: 'text-alert-info', border: 'border-alert-info/30' },
    'Bozza': { bg: 'bg-muted', text: 'text-muted-foreground', border: 'border-border' },
};

export function StatusBadge({ status, children }) {
    const style = STATUS_STYLES[status] || {
        bg: 'bg-muted',
        text: 'text-muted-foreground',
        border: 'border-border'
    };

    return (
        <span className={cn(
            'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border',
            style.bg,
            style.text,
            style.border
        )}>
            {children || status}
        </span>
    );
}

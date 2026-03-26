import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

/**
 * StatCard — Displays a single metric with label, value, and optional icon.
 * Used in dashboards and KPI sections.
 * Uses HD design tokens: shadow-card, p-6, rounded-xl.
 */
export function StatCard({ label, value, icon: Icon, children, className }) {
    return (
        <Card className={className}>
            <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                        <span className="text-sm font-medium text-muted-foreground">{label}</span>
                        <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
                        {children}
                    </div>
                    {Icon && <div className="flex-shrink-0">
                        <Icon size={24} className="text-brand-navy" />
                    </div>}
                </div>
            </CardContent>
        </Card>
    );
}

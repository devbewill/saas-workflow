import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

/**
 * SectionPanel — A titled card section for grouping related content.
 * Used throughout the app wherever a labeled content block is needed.
 */
export function SectionPanel({ title, description, icon: Icon, actions, children, className }) {
    return (
        <Card className={className}>
            {(title || actions) && (
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6 border-b">
                    <div className="space-y-1">
                        <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
                            {Icon && <Icon size={20} className="text-brand-navy" />}
                            {title}
                        </CardTitle>
                        {description && <CardDescription className="text-sm">{description}</CardDescription>}
                    </div>
                    {actions && <div className="flex items-center gap-3">{actions}</div>}
                </CardHeader>
            )}
            <CardContent className={title ? 'pt-6' : 'pt-6'}>
                {children}
            </CardContent>
        </Card>
    );
}

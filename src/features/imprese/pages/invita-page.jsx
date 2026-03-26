import React from "react";
import { PageHeader } from "@/components/composed/page-header";
import { Card } from "@/components/ui/card";

export default function InvitaPage() {
  return (
    <>
      <PageHeader title="Invita" description="Invita nuovi membri" />
      <Card className="p-12 rounded-xl shadow-card">
        <div className="text-center text-muted-foreground">
          <p>Contenuto in arrivo...</p>
        </div>
      </Card>
    </>
  );
}

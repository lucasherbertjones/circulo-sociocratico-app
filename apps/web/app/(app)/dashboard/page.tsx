import { prisma } from "@terrama/database";
import { getServerSession } from "@terrama/auth";

export default async function DashboardPage() {
  const session = await getServerSession();

  const [unitCount, personCount, openTensions] = await Promise.all([
    prisma.unit.count(),
    prisma.person.count(),
    prisma.tension.count({
      where: { status: { in: ["ABERTA", "EM_ANDAMENTO"] } },
    }),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Início</h1>
      <p className="mt-1 text-muted-foreground">
        Bem-vindo{a session?.user.email ? `, ${session.user.email}` : ""} à
        Terramã.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <DashboardCard label="Unidades" value={unitCount} href="/units" />
        <DashboardCard label="Pessoas" value={personCount} href="/people" />
        <DashboardCard
          label="Tensões abertas"
          value={openTensions}
          href="/tensions"
        />
      </div>
    </div>
  );
}

function DashboardCard({
  label,
  value,
  href,
}: {
  label: string;
  value: number;
  href: string;
}) {
  return (
    <a
      href={href}
      className="rounded-lg border bg-card p-6 transition-colors hover:border-brand-200 hover:bg-brand-50/50"
    >
      <p className="text-3xl font-bold text-brand-700">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </a>
  );
}

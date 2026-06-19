import {
  PrismaClient,
  PersonType,
  PersonScope,
  UnitAreaType,
  AppointmentStatus,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed do Terrama...\n");

  // ── Organization ──────────────────────────────────────────────────────────

  const org = await prisma.organization.upsert({
    where: { slug: "terrama" },
    update: {},
    create: {
      name: "Terramã",
      slug: "terrama",
    },
  });
  console.log(`✓ Organização: ${org.name}`);

  // ── Units ─────────────────────────────────────────────────────────────────

  const conselho = await prisma.unit.create({
    data: {
      organizationId: org.id,
      name: "Conselho",
      description: "Círculo de governança geral da Terramã",
    },
  });

  const secretaria = await prisma.unit.create({
    data: {
      organizationId: org.id,
      parentId: conselho.id,
      name: "Secretaria",
      description: "Apoio administrativo e registro de decisões",
    },
  });

  const tesouraria = await prisma.unit.create({
    data: {
      organizationId: org.id,
      parentId: conselho.id,
      name: "Tesouraria",
      description: "Gestão financeira e prestação de contas",
    },
  });
  console.log("✓ Unidades: Conselho, Secretaria, Tesouraria");

  // ── Unit Areas ────────────────────────────────────────────────────────────

  const areas = await Promise.all(
    [conselho, secretaria, tesouraria].flatMap((unit) =>
      (
        [
          [UnitAreaType.GOVERNANCA, "Governança"],
          [UnitAreaType.OPERACIONAL, "Operacional"],
        ] as const
      ).map(([type, label]) =>
        prisma.unitArea.create({
          data: {
            unitId: unit.id,
            type,
          },
        }),
      ),
    ),
  );

  const conselhoGovernanca = areas[0]!;
  const conselhoOperacional = areas[1]!;
  const secretariaGovernanca = areas[2]!;
  const secretariaOperacional = areas[3]!;
  const tesourariaGovernanca = areas[4]!;
  const tesourariaOperacional = areas[5]!;
  console.log("✓ Áreas: GOVERNANCA e OPERACIONAL para cada unidade");

  // ── People ────────────────────────────────────────────────────────────────

  const olivia = await prisma.person.create({
    data: {
      organizationId: org.id,
      type: PersonType.FISICA,
      scope: PersonScope.INTERNA,
      name: "Olívia Madeira",
      email: "olivia@terrama.org",
      bio: "Fundadora e coordenadora geral",
    },
  });

  const henrique = await prisma.person.create({
    data: {
      organizationId: org.id,
      type: PersonType.FISICA,
      scope: PersonScope.INTERNA,
      name: "Henrique Pontes",
      email: "henrique@terrama.org",
      bio: "Facilitador e guardião dos processos",
    },
  });

  const maria = await prisma.person.create({
    data: {
      organizationId: org.id,
      type: PersonType.FISICA,
      scope: PersonScope.INTERNA,
      name: "Maria Silva",
      email: "maria@terrama.org",
      bio: "Secretária e responsável por registros",
    },
  });

  const consultoria = await prisma.person.create({
    data: {
      organizationId: org.id,
      type: PersonType.JURIDICA,
      scope: PersonScope.EXTERNA,
      name: "Consultoria Externa Ltda",
      email: "contato@consultoria-externa.com",
      phone: "+55 11 99999-0000",
      bio: "Assessoria contábil e jurídica terceirizada",
    },
  });
  console.log(
    `✓ Pessoas: ${olivia.name}, ${henrique.name}, ${maria.name}, ${consultoria.name}`,
  );

  // ── Roles ─────────────────────────────────────────────────────────────────

  const coordenador = await prisma.role.create({
    data: {
      organizationId: org.id,
      unitId: conselho.id,
      name: "Coordenador Geral",
      description: "Coordena as atividades do conselho e representa a Terramã",
    },
  });

  const facilitador = await prisma.role.create({
    data: {
      organizationId: org.id,
      unitId: conselho.id,
      name: "Facilitador",
      description: "Facilita reuniões e garante o processo sociocrático",
    },
  });

  const secretario = await prisma.role.create({
    data: {
      organizationId: org.id,
      unitId: secretaria.id,
      name: "Secretário",
      description: "Mantém registros, atas e documentos oficiais",
    },
  });

  const tesoureiro = await prisma.role.create({
    data: {
      organizationId: org.id,
      unitId: tesouraria.id,
      name: "Tesoureiro",
      description: "Gere finanças e presta contas ao conselho",
    },
  });
  console.log(
    "✓ Papéis: Coordenador Geral, Facilitador, Secretário, Tesoureiro",
  );

  // ── Appointments ──────────────────────────────────────────────────────────

  await prisma.appointment.createMany({
    data: [
      {
        roleId: coordenador.id,
        personId: olivia.id,
        status: AppointmentStatus.ATIVA,
      },
      {
        roleId: facilitador.id,
        personId: henrique.id,
        status: AppointmentStatus.ATIVA,
      },
      {
        roleId: secretario.id,
        personId: maria.id,
        status: AppointmentStatus.ATIVA,
      },
    ],
  });
  // Tesoureiro permanece vago (papel sem nomeação)
  console.log(
    "✓ Nomeações: Olívia (coordenadora), Henrique (facilitador), Maria (secretária)",
    "\n  Tesoureiro vago — papel existe sem nomeação",
  );

  // ── Unit Participations ───────────────────────────────────────────────────

  await prisma.unitParticipation.createMany({
    data: [
      { unitId: conselho.id, personId: olivia.id, roleId: coordenador.id },
      { unitId: conselho.id, personId: henrique.id, roleId: facilitador.id },
      { unitId: secretaria.id, personId: maria.id, roleId: secretario.id },
      // Consultoria participa da tesouraria sem papel definido
      { unitId: tesouraria.id, personId: consultoria.id },
    ],
  });

  // ── Unit Area Participations ──────────────────────────────────────────────

  await prisma.unitAreaParticipation.createMany({
    data: [
      // Conselho — Governança
      {
        unitAreaId: conselhoGovernanca.id,
        personId: olivia.id,
        roleId: coordenador.id,
      },
      {
        unitAreaId: conselhoGovernanca.id,
        personId: henrique.id,
        roleId: facilitador.id,
      },
      // Conselho — Operacional
      {
        unitAreaId: conselhoOperacional.id,
        personId: olivia.id,
        roleId: coordenador.id,
      },
      // Secretaria — Operacional
      {
        unitAreaId: secretariaOperacional.id,
        personId: maria.id,
        roleId: secretario.id,
      },
      // Tesouraria — Operacional (consultoria externa)
      { unitAreaId: tesourariaOperacional.id, personId: consultoria.id },
    ],
  });
  console.log(
    "✓ Participações em áreas: Olívia (gov+op conselho), Henrique (gov conselho),",
    "\n  Maria (op secretaria), Consultoria (op tesouraria)",
  );

  // ── Tensions ──────────────────────────────────────────────────────────────

  await prisma.tension.createMany({
    data: [
      {
        organizationId: org.id,
        unitId: secretaria.id,
        authorId: maria.id,
        title: "Processo de registro de decisões está confuso",
        description:
          "Atualmente não temos um formato padrão para registrar decisões do conselho. " +
          "Cada reunião usa um formato diferente, dificultando busca futura.",
        status: "EM_ANALISE",
      },
      {
        organizationId: org.id,
        unitId: tesouraria.id,
        authorId: henrique.id,
        title: "Falta de transparência nos gastos mensais",
        description:
          "Os relatórios financeiros não estão sendo publicados mensalmente conforme " +
          "acordado na última reunião de conselho.",
        status: "ATRIBUIDA",
      },
      {
        organizationId: org.id,
        authorId: olivia.id,
        title: "Precisamos de um processo de onboarding para novos membros",
        description:
          "Não temos material estruturado para acolher novos participantes. " +
          "Isso gera confusão sobre funcionamento e expectativas.",
        status: "NAO_ATRIBUIDA",
      },
    ],
  });
  console.log(
    "✓ Tensões:",
    "\n  1. Processo de registro confuso — EM_ANALISE (Secretaria)",
    "\n  2. Transparência de gastos — ATRIBUIDA (Tesouraria)",
    "\n  3. Processo de onboarding — NAO_ATRIBUIDA (sem unidade)",
  );

  console.log("\n✅ Seed concluído!");
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

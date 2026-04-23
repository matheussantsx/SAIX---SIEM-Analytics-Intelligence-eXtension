import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const CreateEnvironmentSchema = z.object({
  siem: z.string().min(1),
  deployModel: z.string().min(1),
  platforms: z.array(z.string()).min(1),
  tools: z.array(
    z.object({ category: z.string(), name: z.string() })
  ),
  dataSources: z.array(
    z.object({
      dataSourceId: z.string(),
      status: z.enum(["onboarded", "available", "unavailable"]),
    })
  ),
  priorities: z.array(
    z.object({ priority: z.string(), rank: z.number().int().positive() })
  ),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = CreateEnvironmentSchema.parse(body);

    const environment = await prisma.$transaction(async (tx) => {
      const env = await tx.environment.create({
        data: {
          siem: data.siem,
          deployModel: data.deployModel,
          platforms: data.platforms.join(","),
        },
      });

      if (data.tools.length > 0) {
        await tx.environmentTool.createMany({
          data: data.tools.map((t) => ({
            environmentId: env.id,
            category: t.category,
            name: t.name,
          })),
        });
      }

      if (data.dataSources.length > 0) {
        await tx.environmentDataSource.createMany({
          data: data.dataSources
            .filter((ds) => ds.status !== "unavailable")
            .map((ds) => ({
              environmentId: env.id,
              dataSourceId: ds.dataSourceId,
              status: ds.status,
            })),
        });
      }

      if (data.priorities.length > 0) {
        await tx.environmentPriority.createMany({
          data: data.priorities.map((p) => ({
            environmentId: env.id,
            priority: p.priority,
            rank: p.rank,
          })),
        });
      }

      return env;
    });

    return NextResponse.json({
      environmentId: environment.id,
      redirectTo: `/recommendations?environmentId=${environment.id}`,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

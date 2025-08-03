import { getServerSession } from "next-auth/next";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession();
  if (
    !session?.user ||
    (session.user as { role?: string }).role !== "ADMIN"
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const applications = await prisma.application.findMany({
      include: {
        user: true,
        program: true,
        documents: true,
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    return NextResponse.json(applications);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const session = await getServerSession();
  if (
    !session?.user ||
    (session.user as { role?: string }).role !== "ADMIN"
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await req.json();
    const application = await prisma.application.update({
      where: { id: data.id },
      data: {
        status: data.status,
        adminComments: data.comments
      }
    });

    // Send email notification
    await fetch('/api/notifications/email', {
      method: 'POST',
      body: JSON.stringify({
        to: application.userId,
        subject: `Application Status Updated: ${data.status}`,
        text: `Your application status has been updated to ${data.status}. ${data.comments || ''}`
      })
    });

    return NextResponse.json(application);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update application" }, { status: 500 });
  }
}

import { OAuth2Client } from "google-auth-library";
import { NextResponse } from "next/server";
import { getRegisteredAdminByEmail } from "@/lib/api";

function getGoogleClient() {
  const clientId = process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  if (!clientId) {
    throw new Error("Google OAuth is not configured. Set GOOGLE_CLIENT_ID and NEXT_PUBLIC_GOOGLE_CLIENT_ID.");
  }

  return {
    clientId,
    client: new OAuth2Client(clientId),
  };
}

export async function POST(request: Request) {
  try {
    const { credential } = await request.json();

    if (!credential || typeof credential !== "string") {
      return NextResponse.json(
        { success: false, message: "Missing Google credential." },
        { status: 400 }
      );
    }

    const { clientId, client } = getGoogleClient();

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: clientId,
    });

    const payload = ticket.getPayload();
    if (!payload || !payload.email || payload.email_verified !== true) {
      return NextResponse.json(
        { success: false, message: "Google account is not verified or email is missing." },
        { status: 401 }
      );
    }

    const registeredUser = getRegisteredAdminByEmail(payload.email);
    if (!registeredUser) {
      return NextResponse.json(
        {
          success: false,
          message: "This Google account is not authorized or registered for dashboard access.",
        },
        { status: 403 }
      );
    }

    const user = {
      id: registeredUser.id,
      userName: registeredUser.userName,
      email: registeredUser.email,
      phone: "",
      role: registeredUser.role,
      profilePicture: payload.picture || undefined,
      token: `google-${registeredUser.id}-${Date.now()}`,
    };

    return NextResponse.json({ success: true, user });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid Google credential.";
    return NextResponse.json({ success: false, message }, { status: 401 });
  }
}

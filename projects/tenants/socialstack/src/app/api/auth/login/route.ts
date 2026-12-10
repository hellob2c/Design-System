import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  SESSION_COOKIE_NAME,
  signSessionToken,
} from '@/lib/auth/session';

const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(6, 'Password is required'),
});

const DEMO_USERS: Record<
  string,
  { userId: string; name: string; workspaceId: string; role: string }
> = {
  'owner@socialstack.in': {
    userId: 'demo-owner-1',
    name: 'Aarav Mehta (Agency Owner)',
    workspaceId: 'ws-socialstack-demo',
    role: 'AGENCY_OWNER',
  },
  'am1@socialstack.in': {
    userId: 'demo-am-1',
    name: 'Priya Sharma (Account Manager)',
    workspaceId: 'ws-socialstack-demo',
    role: 'ACCOUNT_MANAGER',
  },
  'writer@socialstack.in': {
    userId: 'demo-writer-1',
    name: 'Rohan Verma (Copywriter)',
    workspaceId: 'ws-socialstack-demo',
    role: 'COPYWRITER',
  },
  'designer@socialstack.in': {
    userId: 'demo-designer-1',
    name: 'Neha Kapoor (Designer)',
    workspaceId: 'ws-socialstack-demo',
    role: 'DESIGNER_EDITOR',
  },
  'client@socialstack.in': {
    userId: 'demo-client-1',
    name: 'Vikram Patel (Client Approver)',
    workspaceId: 'ws-socialstack-demo',
    role: 'CLIENT_APPROVER',
  },
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid credentials' },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase().trim();
    const demoUser = DEMO_USERS[email];

    if (!demoUser || parsed.data.password !== 'SocialStack@123') {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const token = await signSessionToken({
      userId: demoUser.userId,
      email,
      name: demoUser.name,
      workspaceId: demoUser.workspaceId,
      role: demoUser.role,
    });

    const response = NextResponse.json({
      user: {
        id: demoUser.userId,
        email,
        name: demoUser.name,
        role: demoUser.role,
      },
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Unable to process login request' },
      { status: 500 }
    );
  }
}

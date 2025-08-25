import { getTestEnv } from '@/server-actions';

export async function GET() {
  const testEnv = await getTestEnv();
  return Response.json({ testEnv });
}

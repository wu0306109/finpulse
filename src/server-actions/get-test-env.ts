'use server';

export async function getTestEnv() {
  return process.env.TEST_ENV;
}

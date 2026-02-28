export type PairDeviceResult = 'success' | 'incorrect' | 'connectivity';

async function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * TODO(backend): Replace with POST /devices/pair
 */
export async function pairDeviceByCode(code: string): Promise<PairDeviceResult> {
  await delay();
  if (!/^\d{6}$/.test(code.trim())) return 'incorrect';
  if (code === '888888') return 'connectivity';
  return 'success';
}

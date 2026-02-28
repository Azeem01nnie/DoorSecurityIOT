export type OtpVerificationResult = 'success' | 'incorrect' | 'connectivity';

const TEST_OTP = '123456';
const CONNECTIVITY_TEST_CODE = '888888';

async function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * TODO(backend): Replace with POST /auth/otp/request
 */
export async function requestOtpByEmail(_email?: string): Promise<'sent' | 'connectivity'> {
  await delay();
  return 'sent';
}

/**
 * TODO(backend): Replace with POST /auth/otp/verify
 */
export async function verifyOtpCode(otp: string): Promise<OtpVerificationResult> {
  await delay();
  if (otp === CONNECTIVITY_TEST_CODE) return 'connectivity';
  if (otp !== TEST_OTP) return 'incorrect';
  return 'success';
}

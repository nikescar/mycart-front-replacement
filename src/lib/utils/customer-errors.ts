const CUSTOMER_ERROR_KEYS: Record<string, string> = {
  "wrong email or password": "account.wrongCredentials",
  "this email is already registered": "account.emailTaken",
};

export function customerErrorKey(message: string | undefined): string {
  return (message && CUSTOMER_ERROR_KEYS[message.toLowerCase()]) || "account.requestFailed";
}

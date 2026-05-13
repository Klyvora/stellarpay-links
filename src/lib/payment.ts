export interface PaymentParams {
  to: string;
  amount: string;
  asset: string;
  issuer?: string;
  memo?: string;
  network: "testnet" | "mainnet";
  label?: string;
}

export interface DecodeResult {
  params: PaymentParams | null;
  error?: string;
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

export function encodePaymentLink(params: PaymentParams): string {
  const url = new URL("/pay", BASE_URL);
  url.searchParams.set("to", params.to);
  url.searchParams.set("amount", params.amount);
  url.searchParams.set("asset", params.asset);
  if (params.issuer) url.searchParams.set("issuer", params.issuer);
  if (params.memo) url.searchParams.set("memo", params.memo);
  if (params.label) url.searchParams.set("label", params.label);
  url.searchParams.set("network", params.network);
  return url.toString();
}

export function decodePaymentLink(searchParams: URLSearchParams): DecodeResult {
  const to = searchParams.get("to");
  const amount = searchParams.get("amount");
  const asset = searchParams.get("asset");
  const network = searchParams.get("network") ?? "testnet";
  if (!to) return { params: null, error: "Missing recipient address" };
  if (!amount) return { params: null, error: "Missing amount" };
  if (!asset) return { params: null, error: "Missing asset" };
  if (!/^G[A-Z0-9]{55}$/.test(to)) return { params: null, error: "Invalid Stellar address" };
  const parsedAmount = parseFloat(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) return { params: null, error: "Invalid amount" };
  return {
    params: {
      to, amount, asset,
      issuer: searchParams.get("issuer") ?? undefined,
      memo: searchParams.get("memo") ?? undefined,
      label: searchParams.get("label") ?? undefined,
      network: network === "mainnet" ? "mainnet" : "testnet",
    },
  };
}

export function truncateAddress(address: string, chars = 6): string {
  if (address.length <= chars * 2) return address;
  return `${address.slice(0, chars)}...${address.slice(-4)}`;
}

export function formatPaymentAmount(amount: string, asset: string): string {
  const num = parseFloat(amount);
  if (isNaN(num)) return `${amount} ${asset}`;
  return `${num.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 7 })} ${asset}`;
}

export const POPULAR_ASSETS = [
  { code: "XLM", issuer: "", label: "XLM (native)" },
  { code: "USDC", issuer: "GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN", label: "USDC" },
  { code: "EURC", issuer: "GDHU6WRG4IEQXM5NZ4BMPKOXHW76MZM4Y2IEMFDVXBSDP6SJY4ITNPP", label: "EURC" },
  { code: "CUSTOM", issuer: "", label: "Custom asset..." },
];
import {
  Networks, Horizon,
  TransactionBuilder, Operation, Asset, Memo, BASE_FEE,
} from "@stellar/stellar-sdk";

const HORIZON_URLS: Record<string, string> = {
  testnet: "https://horizon-testnet.stellar.org",
  mainnet: "https://horizon.stellar.org",
};
const NETWORK_PASSPHRASES: Record<string, string> = {
  testnet: Networks.TESTNET,
  mainnet: Networks.PUBLIC,
};

export interface PaymentTxParams {
  from: string; to: string; amount: string;
  assetCode: string; assetIssuer?: string;
  memo?: string; network: "testnet" | "mainnet";
}

export async function buildPaymentTx(params: PaymentTxParams): Promise<string> {
  const { from, to, amount, assetCode, assetIssuer, memo, network } = params;
  const server = new Horizon.Server(HORIZON_URLS[network]);
  const account = await server.loadAccount(from);
  const asset = assetCode === "XLM" || !assetIssuer ? Asset.native() : new Asset(assetCode, assetIssuer);
  const builder = new TransactionBuilder(account, {
    fee: BASE_FEE, networkPassphrase: NETWORK_PASSPHRASES[network],
  }).addOperation(Operation.payment({ destination: to, asset, amount })).setTimeout(0);
  if (memo?.trim()) builder.addMemo(Memo.text(memo.slice(0, 28)));
  return builder.build().toXDR();
}

export async function submitTx(signedXdr: string, network: "testnet" | "mainnet"): Promise<string> {
  const server = new Horizon.Server(HORIZON_URLS[network]);
  const tx = TransactionBuilder.fromXDR(signedXdr, NETWORK_PASSPHRASES[network]);
  try {
    const result = await server.submitTransaction(tx);
    return result.hash;
  } catch (e: unknown) {
    const err = e as { response?: { data?: { extras?: { result_codes?: unknown } } } };
    const codes = err?.response?.data?.extras?.result_codes;
    if (codes) throw new Error(JSON.stringify(codes));
    throw e;
  }
}

export async function getBalance(address: string, assetCode: string, network: "testnet" | "mainnet"): Promise<string | null> {
  try {
    const server = new Horizon.Server(HORIZON_URLS[network]);
    const account = await server.loadAccount(address);
    if (assetCode === "XLM") {
      const b = account.balances.find((b) => b.asset_type === "native");
      return b ? b.balance : null;
    }
    const b = account.balances.find((b) => b.asset_type !== "native" && "asset_code" in b && b.asset_code === assetCode);
    return b && "balance" in b ? b.balance : null;
  } catch { return null; }
}
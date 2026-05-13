"use client";

import { useState, useEffect } from "react";
import clsx from "clsx";
import { type PaymentParams, truncateAddress, formatPaymentAmount } from "@/lib/payment";
import { useFreighter } from "../lib/useFreighter";

import { buildPaymentTx, submitTx, getBalance } from "@/lib/stellar";

interface Props {
  params: PaymentParams;
}

type Status = "idle" | "building" | "signing" | "submitting" | "success" | "error";

export default function PaymentCard({ params }: Props) {
  const { publicKey, connected, loading: walletLoading, error: walletError, connect, sign } = useFreighter();
  const [status, setStatus] = useState<Status>("idle");
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [senderBalance, setSenderBalance] = useState<string | null>(null);

  const networkLabel = params.network === "mainnet" ? "Mainnet" : "Testnet";
  const explorerBase =
    params.network === "mainnet"
      ? "https://stellar.expert/explorer/public/tx"
      : "https://stellar.expert/explorer/testnet/tx";

  // Fetch sender balance when wallet connects
  useEffect(() => {
    if (!publicKey) return;
    getBalance(publicKey, params.asset, params.network).then(setSenderBalance);
  }, [publicKey, params.asset, params.network]);

  const handlePay = async () => {
    if (!publicKey) return;
    setStatus("building");
    setErrorMsg(null);

    try {
      const xdr = await buildPaymentTx({
        from: publicKey,
        to: params.to,
        amount: params.amount,
        assetCode: params.asset,
        assetIssuer: params.issuer,
        memo: params.memo,
        network: params.network,
      });

      setStatus("signing");
      const signedXdr = await sign(xdr, params.network);

      setStatus("submitting");
      const hash = await submitTx(signedXdr, params.network);

      setTxHash(hash);
      setStatus("success");
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : "Transaction failed");
      setStatus("error");
    }
  };

  const statusMessages: Record<Status, string> = {
    idle: `Send ${formatPaymentAmount(params.amount, params.asset)}`,
    building: "Building transaction...",
    signing: "Sign in Freighter...",
    submitting: "Submitting to Stellar...",
    success: "Payment sent!",
    error: "Try again",
  };

  if (status === "success" && txHash) {
    return (
      <div className="card text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-sp-green/20 border-2 border-sp-green flex items-center justify-center mx-auto text-3xl">
          ✓
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Payment sent!</h2>
          <p className="text-sp-muted text-sm mt-1">
            {formatPaymentAmount(params.amount, params.asset)} sent to{" "}
            {truncateAddress(params.to)}
          </p>
        </div>
        <a
          href={`${explorerBase}/${txHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost inline-block"
        >
          View on Stellar Expert
        </a>
      </div>
    );
  }

  return (
    <div className="card space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-14 h-14 rounded-full bg-hero-gradient flex items-center justify-center mx-auto text-2xl font-bold">
          ✦
        </div>
        {params.label && (
          <p className="text-sp-muted text-sm">{params.label}</p>
        )}
        <div>
          <p className="text-4xl font-bold text-white tracking-tight">
            {params.amount}
          </p>
          <p className="text-sp-blue text-lg font-semibold mt-0.5">
            {params.asset}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3 bg-sp-bg rounded-xl p-4">
        <div className="flex justify-between text-sm">
          <span className="text-sp-muted">To</span>
          <span className="font-mono text-white text-xs">
            {truncateAddress(params.to)}
          </span>
        </div>
        {params.memo && (
          <div className="flex justify-between text-sm">
            <span className="text-sp-muted">Memo</span>
            <span className="text-white">{params.memo}</span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-sp-muted">Network</span>
          <span
            className={clsx(
              "badge",
              params.network === "mainnet"
                ? "bg-sp-green/10 text-sp-green"
                : "bg-sp-blue/10 text-sp-blue"
            )}
          >
            {networkLabel}
          </span>
        </div>
        {senderBalance !== null && (
          <div className="flex justify-between text-sm">
            <span className="text-sp-muted">Your balance</span>
            <span className="text-white">
              {parseFloat(senderBalance).toFixed(2)} {params.asset}
            </span>
          </div>
        )}
      </div>

      {/* Action */}
      {!connected ? (
        <div className="space-y-3">
          <button
            onClick={connect}
            disabled={walletLoading}
            className="btn-primary w-full"
          >
            {walletLoading ? "Connecting..." : "Connect Freighter to Pay"}
          </button>
          {walletError && (
            <p className="text-xs text-sp-red text-center">{walletError}</p>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <button
            onClick={handlePay}
            disabled={status !== "idle" && status !== "error"}
            className="btn-primary w-full"
          >
            {statusMessages[status]}
          </button>
          {errorMsg && (
            <p className="text-xs text-sp-red bg-red-950/20 border border-red-900/20 rounded-xl px-3 py-2 text-center">
              {errorMsg}
            </p>
          )}
          <p className="text-xs text-sp-muted text-center">
            Paying from {truncateAddress(publicKey!)}
          </p>
        </div>
      )}
    </div>
  );
}
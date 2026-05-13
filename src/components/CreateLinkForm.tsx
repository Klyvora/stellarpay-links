"use client";

import { useState } from "react";
import {
  encodePaymentLink,
  POPULAR_ASSETS,
  type PaymentParams,
} from "@/lib/payment";
import { useFreighter } from "../lib/useFreighter";
import QRCodeDisplay from "./QRCodeDisplay";

const NETWORK = (process.env.NEXT_PUBLIC_NETWORK ?? "testnet") as
  | "testnet"
  | "mainnet";

export default function CreateLinkForm() {
  const { publicKey, connected, loading, error, connect, disconnect } =
    useFreighter();

  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedAsset, setSelectedAsset] = useState("USDC");
  const [customCode, setCustomCode] = useState("");
  const [customIssuer, setCustomIssuer] = useState("");
  const [memo, setMemo] = useState("");
  const [label, setLabel] = useState("");
  const [useWallet, setUseWallet] = useState(false);
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const assetObj = POPULAR_ASSETS.find((a) => a.code === selectedAsset);
  const isCustom = selectedAsset === "CUSTOM";

  const handleUseWallet = () => {
    if (publicKey) {
      setTo(publicKey);
      setUseWallet(true);
    }
  };

  const handleGenerate = () => {
    const assetCode = isCustom ? customCode : selectedAsset;
    const assetIssuer = isCustom
      ? customIssuer
      : assetObj?.issuer ?? "";

    const params: PaymentParams = {
      to: useWallet && publicKey ? publicKey : to,
      amount,
      asset: assetCode,
      issuer: assetIssuer || undefined,
      memo: memo || undefined,
      label: label || undefined,
      network: NETWORK,
    };

    setGeneratedLink(encodePaymentLink(params));
  };

  const handleCopy = async () => {
    if (!generatedLink) return;
    await navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isValid =
    amount &&
    parseFloat(amount) > 0 &&
    (useWallet ? !!publicKey : to.length === 56) &&
    (isCustom ? customCode && customIssuer : true);

  return (
    <div className="space-y-5">
      {/* Recipient */}
      <div>
        <label className="label">Recipient address</label>
        <div className="flex gap-2">
          <input
            value={useWallet && publicKey ? publicKey : to}
            onChange={(e) => { setTo(e.target.value); setUseWallet(false); }}
            placeholder="G... (56 characters)"
            maxLength={56}
            className="input font-mono text-xs flex-1"
            readOnly={useWallet}
          />
          {!connected ? (
            <button
              onClick={connect}
              disabled={loading}
              className="btn-ghost text-xs px-3 whitespace-nowrap"
            >
              {loading ? "..." : "Use wallet"}
            </button>
          ) : (
            <button
              onClick={handleUseWallet}
              className="btn-ghost text-xs px-3 whitespace-nowrap"
            >
              {useWallet ? "My wallet" : "Use mine"}
            </button>
          )}
        </div>
        {error && <p className="text-xs text-sp-red mt-1.5">{error}</p>}
        {connected && publicKey && (
          <p className="text-xs text-sp-green mt-1.5">
            Freighter connected: {publicKey.slice(0, 8)}...
            <button
              onClick={disconnect}
              className="ml-2 text-sp-muted hover:text-sp-red"
            >
              disconnect
            </button>
          </p>
        )}
      </div>

      {/* Amount + Asset */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Amount</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            type="number"
            min="0"
            step="0.0000001"
            placeholder="0.00"
            className="input"
          />
        </div>
        <div>
          <label className="label">Asset</label>
          <select
            value={selectedAsset}
            onChange={(e) => setSelectedAsset(e.target.value)}
            className="select"
          >
            {POPULAR_ASSETS.map((a) => (
              <option key={a.code} value={a.code}>
                {a.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Custom asset fields */}
      {isCustom && (
        <div className="space-y-3 p-4 bg-sp-bg border border-sp-border rounded-xl">
          <p className="text-xs text-sp-muted">Custom asset details</p>
          <input
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value.toUpperCase())}
            placeholder="Asset code (e.g. NGNT)"
            maxLength={12}
            className="input"
          />
          <input
            value={customIssuer}
            onChange={(e) => setCustomIssuer(e.target.value)}
            placeholder="Issuer address G..."
            maxLength={56}
            className="input font-mono text-xs"
          />
        </div>
      )}

      {/* Memo */}
      <div>
        <label className="label">
          Memo <span className="text-sp-muted normal-case">(optional, 28 chars)</span>
        </label>
        <input
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          maxLength={28}
          placeholder="Invoice #42, Project payment..."
          className="input"
        />
      </div>

      {/* Label */}
      <div>
        <label className="label">
          Link label <span className="text-sp-muted normal-case">(optional)</span>
        </label>
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          maxLength={50}
          placeholder="Freelance design work"
          className="input"
        />
      </div>

      {/* Generate button */}
      <button
        onClick={handleGenerate}
        disabled={!isValid}
        className="btn-primary w-full"
      >
        Generate Payment Link
      </button>

      {/* Generated link output */}
      {generatedLink && (
        <div className="space-y-4 pt-2">
          <div className="bg-sp-bg border border-sp-green/30 rounded-xl p-4">
            <p className="text-xs text-sp-green mb-2 font-medium">
              Your payment link is ready
            </p>
            <p className="font-mono text-xs text-white/70 break-all leading-relaxed">
              {generatedLink}
            </p>
          </div>

          <div className="flex gap-3">
            <button onClick={handleCopy} className="btn-primary flex-1">
              {copied ? "Copied!" : "Copy Link"}
            </button>
            <a
              href={generatedLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex-1 text-center"
            >
              Preview
            </a>
          </div>

          <QRCodeDisplay url={generatedLink} />
        </div>
      )}
    </div>
  );
}
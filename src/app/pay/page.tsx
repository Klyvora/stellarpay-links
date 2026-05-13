"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { decodePaymentLink } from "@/lib/payment";
import PaymentCard from "@/components/PaymentCard";

function PayContent() {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const { params: payment, error } = decodePaymentLink(params);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-sp-border bg-sp-card/60 backdrop-blur">
        <div className="max-w-lg mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-xl bg-hero-gradient flex items-center justify-center text-xs font-bold">S</div>
            <span className="font-bold text-sm">StellarPay <span className="text-sp-blue">Links</span></span>
          </a>
          <span className="text-xs px-2 py-1 rounded-full bg-sp-card border border-sp-border text-sp-muted">
            {payment?.network === "mainnet" ? "Mainnet" : "Testnet"}
          </span>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          {error || !payment ? (
            <div className="card text-center space-y-4">
              <div className="text-4xl">⚠</div>
              <h1 className="font-bold text-white">Invalid payment link</h1>
              <p className="text-sp-muted text-sm">{error ?? "Missing required fields."}</p>
              <a href="/" className="btn-primary inline-block">Create a valid link</a>
            </div>
          ) : (
            <PaymentCard params={payment} />
          )}
        </div>
      </main>
      <footer className="py-4 text-center">
        <p className="text-xs text-sp-muted">Powered by <a href="/" className="text-sp-blue hover:underline">StellarPay Links</a></p>
      </footer>
    </div>
  );
}

export default function PayPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-sp-muted">Loading...</div>}>
      <PayContent />
    </Suspense>
  );
}
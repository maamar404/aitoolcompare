"use client";

import { getToolBySlug } from "@/lib/tools";

type WinnerValue = string; // "a" | "b" | "tie"

type Props = {
  toolA: string;
  toolB: string;
  winnerPrice: WinnerValue;
  winnerFeatures: WinnerValue;
  winnerCompliance: WinnerValue;
  winnerSolo: WinnerValue;
  winnerTeam: WinnerValue;
};

const CRITERIA = [
  { key: "price" as const, label: "Price" },
  { key: "features" as const, label: "Features" },
  { key: "compliance" as const, label: "Compliance" },
  { key: "solo" as const, label: "Solo use" },
  { key: "team" as const, label: "Team use" },
];

type CriteriaKey = (typeof CRITERIA)[number]["key"];

function winnerFor(key: CriteriaKey, props: Props): WinnerValue {
  const map: Record<CriteriaKey, WinnerValue> = {
    price: props.winnerPrice,
    features: props.winnerFeatures,
    compliance: props.winnerCompliance,
    solo: props.winnerSolo,
    team: props.winnerTeam,
  };
  return map[key];
}

function Cell({ winner, side }: { winner: WinnerValue; side: "a" | "b" }) {
  const isWinner = winner === side;
  const isTie = winner === "tie";

  if (isTie) {
    return (
      <span className="inline-flex items-center gap-1 text-sm text-tie">
        <TieIcon />
        Tie
      </span>
    );
  }

  if (isWinner) {
    return (
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-winner">
        <WinIcon />
        Winner
      </span>
    );
  }

  return <span className="text-sm text-loser">—</span>;
}

function WinIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TieIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 8h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function VerdictTable(props: Props) {
  const a = getToolBySlug(props.toolA);
  const b = getToolBySlug(props.toolB);

  return (
    <div className="not-prose my-8 px-4 sm:px-6 lg:px-8">
      <div className="overflow-x-auto rounded-lg border border-border bg-bg-subtle px-5 py-1">
        <table className="w-full min-w-[320px] text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2.5 pr-4 font-semibold text-text">Criteria</th>
              <th className="py-2.5 pr-4 font-semibold text-text">{a.name}</th>
              <th className="py-2.5 font-semibold text-text">{b.name}</th>
            </tr>
          </thead>
          <tbody>
            {CRITERIA.map(({ key, label }) => (
              <tr key={key} className="border-b border-border last:border-0">
                <td className="py-2.5 pr-4 text-text-muted">{label}</td>
                <td className="py-2.5 pr-4">
                  <Cell winner={winnerFor(key, props)} side="a" />
                </td>
                <td className="py-2.5">
                  <Cell winner={winnerFor(key, props)} side="b" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

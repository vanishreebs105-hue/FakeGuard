import jsPDF from "jspdf";
import type { AccountFeatures, PredictionResponse, ExplanationResponse } from "./api";

interface ReportInput {
  username: string;
  features: AccountFeatures;
  result: PredictionResponse;
  explanation: ExplanationResponse | null;
}

/** Human-readable labels for the feature keys */
const FEATURE_LABELS: Record<string, string> = {
  profile_pic: "Profile picture present",
  nums_length_username: "Digits ratio in username",
  fullname_words: "Full name word count",
  nums_length_fullname: "Digits ratio in full name",
  name_eq_username: "Name matches username",
  description_length: "Bio description length",
  external_url: "External URL present",
  private: "Account is private",
  num_posts: "Posts",
  num_followers: "Followers",
  num_follows: "Following",
  follower_following_ratio: "Follower / Following ratio",
  posts_per_follower: "Posts per follower",
  zero_posts: "Zero posts",
  zero_followers: "Zero followers",
};

function generateReportId(): string {
  const now = new Date();
  const stamp =
    now.getFullYear().toString() +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `FG-${stamp}-${rand}`;
}

export function generateReport(input: ReportInput): void {
  const { username, features, result, explanation } = input;
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 40;
  const contentW = pageW - margin * 2;
  const footerTop = pageH - 70;

  // Palette
  const inkDark = "#14161a";
  const inkMid = "#4a4d55";
  const inkLight = "#767a83";
  const accent = "#0f3a3f";
  const coral = "#e0704a";
  const verdictColor =
    result.label === "Fake"
      ? "#7c2d12"
      : result.label === "Real"
      ? "#365026"
      : "#b45309";
  const lineColor = "#ddd6c7";

  let cursorY = margin;

  /* Helper — ensure we don't draw into the footer zone */
  const ensureSpace = (needed: number) => {
    if (cursorY + needed > footerTop - 20) {
      doc.addPage();
      cursorY = margin;
    }
  };

  /* ═══════════════════════════════════════════
     HEADER BAR (only on first page)
     ═══════════════════════════════════════════ */
  doc.setFillColor(accent);
  doc.rect(0, 0, pageW, 70, "F");
  doc.setFillColor("#ffffff");
  doc.circle(margin + 12, 35, 12, "F");
  doc.setFillColor(accent);
  doc.circle(margin + 12, 35, 6, "F");

  doc.setTextColor("#ffffff");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("FakeGuard", margin + 34, 30);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor("#c8d4d4");
  doc.text("Account Intelligence", margin + 34, 46);

  doc.setFontSize(9);
  doc.setTextColor("#8a9d9d");
  doc.text("fakeguard.app", pageW - margin, 30, { align: "right" });

  cursorY = 70 + 30;

  /* ═══════════════════════════════════════════
     TITLE + REPORT ID
     ═══════════════════════════════════════════ */
  doc.setTextColor(inkDark);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Account Investigation Report", margin, cursorY);
  cursorY += 20;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(inkLight);
  const reportId = generateReportId();
  const generatedAt = new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  doc.text(`Report ID: ${reportId}`, margin, cursorY);
  doc.text(`Generated: ${generatedAt}`, pageW - margin, cursorY, { align: "right" });
  cursorY += 22;

  /* ═══════════════════════════════════════════
     SECTION: ACCOUNT ANALYZED
     ═══════════════════════════════════════════ */
  doc.setDrawColor(lineColor);
  doc.line(margin, cursorY, pageW - margin, cursorY);
  cursorY += 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(coral);
  doc.text("ACCOUNT ANALYZED", margin, cursorY);
  cursorY += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(inkDark);
  const displayUsername = username.startsWith("@") ? username : `@${username}`;
  doc.text(`Username: ${displayUsername}`, margin, cursorY);
  cursorY += 22;

  /* ── Verdict block ── */
  const boxH = 90;
  ensureSpace(boxH + 20);
  doc.setFillColor(verdictColor);
  doc.roundedRect(margin, cursorY, contentW, boxH, 6, 6, "F");

  doc.setTextColor("#ffffff");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("PREDICTION", margin + 16, cursorY + 20);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  const verdictText =
    result.label === "Fake"
      ? "Potentially Fake"
      : result.label === "Real"
      ? "Genuine Account"
      : "Inconclusive";
  doc.text(verdictText, margin + 16, cursorY + 48);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor("#e5e5e5");
  doc.text("RISK LEVEL", pageW - margin - 140, cursorY + 20);
  doc.text("MODEL OUTPUT", pageW - margin - 140, cursorY + 55);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor("#ffffff");
  doc.text(result.risk_level.toUpperCase(), pageW - margin - 140, cursorY + 38);

  const cappedPct = Math.min(result.confidence * 100, 99.9).toFixed(2);
  doc.setFontSize(14);
  doc.text(`${cappedPct}%`, pageW - margin - 140, cursorY + 73);

  cursorY += boxH + 26;

  /* ═══════════════════════════════════════════
     SECTION: DETECTION ENGINE
     ═══════════════════════════════════════════ */
  ensureSpace(120);
  doc.setDrawColor(lineColor);
  doc.line(margin, cursorY, pageW - margin, cursorY);
  cursorY += 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(coral);
  doc.text("DETECTION ENGINE", margin, cursorY);
  cursorY += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  const engineRows: [string, string][] = [
    ["Model", "XGBoost + Quantum-Inspired Encoder"],
    ["Training corpus", "5,000 labelled accounts (2,500 fake · 2,500 genuine)"],
    ["Explainability", "SHAP (Shapley Additive exPlanations)"],
    ["Backend", "FastAPI · Python 3.10+"],
  ];

  engineRows.forEach(([k, v]) => {
    doc.setTextColor(inkLight);
    doc.text(k, margin, cursorY);
    doc.setTextColor(inkDark);
    doc.text(v, margin + 120, cursorY);
    cursorY += 16;
  });
  cursorY += 10;

  /* ═══════════════════════════════════════════
     SECTION: INPUT CHARACTERISTICS
     ═══════════════════════════════════════════ */
  ensureSpace(80);
  doc.setDrawColor(lineColor);
  doc.line(margin, cursorY, pageW - margin, cursorY);
  cursorY += 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(coral);
  doc.text("INPUT CHARACTERISTICS", margin, cursorY);
  cursorY += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  Object.entries(features).forEach(([key, value]) => {
    if (!FEATURE_LABELS[key]) return;
    ensureSpace(20);
    doc.setTextColor(inkMid);
    doc.text(FEATURE_LABELS[key], margin, cursorY);
    doc.setTextColor(inkDark);
    doc.text(String(value), pageW - margin, cursorY, { align: "right" });
    cursorY += 15;
    doc.setDrawColor("#f0ece2");
    doc.line(margin, cursorY - 6, pageW - margin, cursorY - 6);
  });

  cursorY += 16;

  /* ═══════════════════════════════════════════
     SECTION: FEATURE CONTRIBUTIONS (SHAP)
     ═══════════════════════════════════════════ */
  if (explanation && explanation.contributions.length > 0) {
    ensureSpace(100);
    doc.setDrawColor(lineColor);
    doc.line(margin, cursorY, pageW - margin, cursorY);
    cursorY += 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(coral);
    doc.text("FEATURE CONTRIBUTIONS (SHAP)", margin, cursorY);
    cursorY += 18;

    doc.setFontSize(9);
    doc.setTextColor(inkLight);
    doc.text("Feature", margin, cursorY);
    doc.text("Contribution", pageW - margin - 120, cursorY, { align: "right" });
    doc.text("Direction", pageW - margin, cursorY, { align: "right" });
    cursorY += 14;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);

    const sortedContribs = [...explanation.contributions]
      .sort((a, b) => Math.abs(b.shap_value) - Math.abs(a.shap_value))
      .slice(0, 8);

    sortedContribs.forEach((c) => {
      ensureSpace(20);
      const label = FEATURE_LABELS[c.feature] || c.feature;
      const dir = c.shap_value > 0 ? "Fake" : "Genuine";

      doc.setTextColor(inkDark);
      doc.text(label, margin, cursorY);

      doc.setTextColor(c.shap_value > 0 ? "#8a2c1c" : "#1f5c3d");
      doc.text(
        `${c.shap_value > 0 ? "+" : ""}${c.shap_value.toFixed(3)}`,
        pageW - margin - 120,
        cursorY,
        { align: "right" }
      );

      doc.text(dir, pageW - margin, cursorY, { align: "right" });
      cursorY += 15;
      doc.setDrawColor("#f0ece2");
      doc.line(margin, cursorY - 6, pageW - margin, cursorY - 6);
    });
  }

  /* ═══════════════════════════════════════════
     FOOTER — drawn on every page
     ═══════════════════════════════════════════ */
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor(lineColor);
    doc.line(margin, footerTop, pageW - margin, footerTop);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(8.5);
    doc.setTextColor(inkLight);
    const disclaimer =
      "This report is generated by a machine-learning model and represents a risk assessment, " +
      "not definitive proof that the account is fraudulent. Use responsibly.";
    const lines = doc.splitTextToSize(disclaimer, contentW);
    doc.text(lines, margin, footerTop + 14);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(inkLight);
    doc.text(
      "Generated by FakeGuard · Account Intelligence Platform",
      margin,
      pageH - 20
    );
    doc.text(`Page ${i} of ${pageCount}`, pageW - margin, pageH - 20, {
      align: "right",
    });
  }

  /* ═══════════════════════════════════════════
     SAVE
     ═══════════════════════════════════════════ */
  const filename = `FakeGuard-Report-${displayUsername.replace(
    "@",
    ""
  )}-${reportId}.pdf`;
  doc.save(filename);
}
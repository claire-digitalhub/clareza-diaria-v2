import { describe, it, expect } from "vitest";
import { getWeeklyReportPrintContent } from "@/lib/weeklyReport";
import type { DailyEntry } from "@/lib/types";

const entry = (date: string, notes?: string): DailyEntry => ({
  date,
  energy: "alta",
  mood: "feliz",
  sleepQuality: "boa",
  stressLevel: "baixo",
  notes,
});

describe("getWeeklyReportPrintContent", () => {
  it("escapa HTML nas notas do usuário", () => {
    const html = getWeeklyReportPrintContent(
      [entry("2026-07-20", "dormi <mal> & \"cansada\"")],
      "1 dia registrado",
      [],
      [{ note: 'dormi <mal> & "cansada"', date: "2026-07-20" }]
    );

    expect(html).not.toContain("<mal>");
    expect(html).toContain("dormi &lt;mal&gt; &amp; &quot;cansada&quot;");
  });

  it("mantém notas sem caracteres especiais intactas", () => {
    const html = getWeeklyReportPrintContent(
      [entry("2026-07-20", "dia tranquilo")],
      "1 dia registrado",
      [],
      [{ note: "dia tranquilo", date: "2026-07-20" }]
    );

    expect(html).toContain("dia tranquilo");
  });
});

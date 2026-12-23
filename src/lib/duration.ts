/**
 * Tempo desde o mês de início ("2023-08") até hoje, como o LinkedIn conta:
 * o mês atual entra na soma.
 */
export function durationSince(start: string, now = new Date()) {
  const today = now.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  const months = (date: string) => Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7));
  const total = months(today) - months(start) + 1;
  const years = Math.floor(total / 12);
  const rest = total % 12;
  return [
    years && `${years} ${years === 1 ? "ano" : "anos"}`,
    rest && `${rest} ${rest === 1 ? "mês" : "meses"}`,
  ]
    .filter(Boolean)
    .join(" ");
}

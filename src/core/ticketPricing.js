// Gallery ticket pricing in VND: base, student half, group discount.
export function ticketTotal({ adults = 0, students = 0 }, baseVnd = 120000) {
  const people = adults + students;
  let total = adults * baseVnd + students * baseVnd * 0.5;
  if (people >= 10) total *= 0.85; else if (people >= 5) total *= 0.9;
  return Math.round(total);
}

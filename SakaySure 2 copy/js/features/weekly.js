import { optimize } from "../core/optimizer.js";
// Multiple-choice knapsack. Only options that meet individual time/availability constraints qualify.
export function planWeek({ trips, edges, history = [], budget }) {
  if (
    !Number.isFinite(budget) ||
    budget < 0 ||
    trips.length < 1 ||
    trips.length > 14
  )
    return { error: "Enter 1–14 trips and a nonnegative remaining allowance." };
  const cap = Math.round(budget * 100);
  let states = [{ cost: 0, score: 0, choices: [] }];
  for (const trip of trips) {
    const opts = optimize({
      ...trip,
      edges,
      history,
      budget,
      priority: trip.priority || "balanced",
    }).options.filter((o) => o.feasible);
    if (!opts.length)
      return {
        error: `No feasible option for ${trip.date} (${trip.direction}).`,
      };
    const next = new Map();
    for (const st of states)
      for (const [rank, o] of opts.entries()) {
        const cost = st.cost + Math.round(o.fare * 100);
        if (cost > cap) continue;
        const score = st.score + rank * (trip.weight || 1);
        const prev = next.get(cost);
        if (!prev || score < prev.score)
          next.set(cost, {
            cost,
            score,
            choices: [...st.choices, { trip, option: o }],
          });
      }
    let best = Infinity;
    states = [...next.values()]
      .sort((a, b) => a.cost - b.cost)
      .filter((x) => {
        if (x.score >= best) return false;
        best = x.score;
        return true;
      });
    if (!states.length)
      return { error: "Remaining allowance cannot cover all feasible trips." };
    if (states.length > 20000)
      return {
        error:
          "Search is too large. Reduce the number of connections or trips.",
      };
  }
  const best = states.sort((a, b) => a.score - b.score || a.cost - b.cost)[0];
  return {
    choices: best.choices,
    total: best.cost / 100,
    remaining: (cap - best.cost) / 100,
  };
}

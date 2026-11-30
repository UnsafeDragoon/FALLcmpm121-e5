import { type Puzzle } from "../core/mod.ts";
import { hasCrate } from "../core/puzzle.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  const goalsMet = puzzle.layout.goals.filter((goal) => hasCrate(puzzle, goal));
  return (
    <dl className="status">
      <dt>Goals Met</dt>
      <dd>{goalsMet.length}</dd>
    </dl>
  );
}

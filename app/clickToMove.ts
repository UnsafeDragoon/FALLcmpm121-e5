import type { Controller } from "./controllers.ts";
import type { Position } from "../core/puzzle.ts";

function findClickDir(player: Position, tile: Position) {
  const dx = tile.x - player.x;
  const dy = tile.y - player.y;

  if (dx === 0 && dy === -1) return "up";
  if (dx === 0 && dy === 1) return "down";
  if (dx === -1 && dy === 0) return "left";
  if (dx === 1 && dy === 0) return "right";

  return undefined;
}
export const clickToMove: Controller = {
  label: "Click a neighboring tile to move.",
  attach(session, board) {
    const stop = board.onTileClick((at) => {
      const player = session.getState().puzzle.player;
      const direction = findClickDir(player, at);

      if (direction) {
        session.dispatch({ kind: "move", direction });
      }
    });
    return stop;
  },
};

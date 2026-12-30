import type { Button, Project } from "#lib/projects.ts";

/** roughly how many characters fit across a card, by number of lanes */
const LINE_LENGTHS = { 1: 52, 2: 41, 3: 30 };

/** estimates how many rows a card's buttons wrap onto */
function countButtonRows(buttons: Button[], lineLength: number): number {
  let rows = 1;
  let rowLength = 0;
  for (const { text } of buttons) {
    // the padding, icon and gap are about nine characters wide
    const buttonLength = text.length + 9;
    if (rowLength + buttonLength > lineLength) {
      rows += 1;
      rowLength = 0;
    }
    rowLength += buttonLength;
  }
  return rows;
}

/** estimates a card's height in pixels, including the gap below it */
function estimateHeight(
  { description, buttons }: Project,
  lineLength: number,
): number {
  const descriptionLines = Math.ceil(description.length / lineLength);
  return (
    264 + 24 * descriptionLines + 56 * countButtonRows(buttons, lineLength)
  );
}

/** puts each card, in order, in the lane with the least in it so far */
export function assignLanes(
  projects: Project[],
  laneCount: keyof typeof LINE_LENGTHS,
): Project[][] {
  const lanes = Array.from({ length: laneCount }, () => ({
    height: 0,
    cards: [] as Project[],
  }));
  for (const project of projects) {
    const shortest = lanes.reduce((best, lane) =>
      lane.height < best.height ? lane : best,
    );
    shortest.cards.push(project);
    shortest.height += estimateHeight(project, LINE_LENGTHS[laneCount]);
  }
  return lanes.map(({ cards }) => cards);
}

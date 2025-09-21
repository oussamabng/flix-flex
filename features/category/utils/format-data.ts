import { type Item, type EmptyItem } from '@/features/category';

export function formatData(data: Item[], numColumns: number): Item[] {
  const padded = [...data];
  const numberOfFullRows = Math.floor(data.length / numColumns);
  let numberOfElementsLastRow = data.length - numberOfFullRows * numColumns;

  while (numberOfElementsLastRow !== 0 && numberOfElementsLastRow !== numColumns) {
    const emptyItem: EmptyItem = { id: `blank-${numberOfElementsLastRow}`, empty: true };
    padded.push(emptyItem);
    numberOfElementsLastRow++;
  }

  return padded;
}

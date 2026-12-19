export class UndoRedoStack<T> {
  private undoItems: T[] = [];
  private redoItems: T[] = [];
  private readonly maxHistory: number;

  constructor(maxHistory = 100) {
    this.maxHistory = Math.max(1, maxHistory);
  }

  record(state: T): void {
    this.undoItems.push(state);
    if (this.undoItems.length > this.maxHistory) {
      this.undoItems.shift();
    }
    this.redoItems = [];
  }

  canUndo(): boolean {
    return this.undoItems.length > 0;
  }

  canRedo(): boolean {
    return this.redoItems.length > 0;
  }

  undo(currentState: T): T | undefined {
    const previous = this.undoItems.pop();
    if (previous === undefined) return undefined;
    this.redoItems.push(currentState);
    return previous;
  }

  redo(currentState: T): T | undefined {
    const next = this.redoItems.pop();
    if (next === undefined) return undefined;
    this.undoItems.push(currentState);
    return next;
  }

  clear(): void {
    this.undoItems = [];
    this.redoItems = [];
  }
}

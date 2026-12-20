import fs from 'node:fs';
import path from 'node:path';

export interface OperationLogEntry {
  timestamp: string;
  action: string;
  entity: string;
  detail?: string;
}

export class OperationLog {
  private readonly filePath: string;

  constructor(filePath = path.join('logs', 'operations.log')) {
    this.filePath = filePath;
  }

  append(entry: OperationLogEntry): void {
    const dir = path.dirname(this.filePath);
    fs.mkdirSync(dir, { recursive: true });

    const line = `${JSON.stringify(entry)}\n`;
    const buffer = Buffer.from(line, 'utf8');
    const fd = fs.openSync(this.filePath, 'a', 0o644);

    try {
      let writtenTotal = 0;
      while (writtenTotal < buffer.length) {
        const written = fs.writeSync(fd, buffer, writtenTotal, buffer.length - writtenTotal);
        writtenTotal += written;
      }
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
  }

  readAll(): OperationLogEntry[] {
    if (!fs.existsSync(this.filePath)) {
      return [];
    }
    const content = fs.readFileSync(this.filePath, 'utf8');
    return content
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map((line) => JSON.parse(line) as OperationLogEntry);
  }
}

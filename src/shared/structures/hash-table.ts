interface HashEntry<K, V> {
  key: K;
  value: V;
  next: HashEntry<K, V> | null;
}

export class HashTable<K extends string | number, V> {
  private buckets: Array<HashEntry<K, V> | null>;
  private count = 0;
  private readonly loadFactorThreshold = 0.75;

  constructor(initialCapacity = 64) {
    const cap = Math.max(8, initialCapacity);
    this.buckets = new Array<HashEntry<K, V> | null>(cap).fill(null);
  }

  get size(): number {
    return this.count;
  }

  get capacity(): number {
    return this.buckets.length;
  }

  private hash(key: K, bucketCount: number): number {
    const str = String(key);
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % bucketCount;
  }

  private rehashIfNeeded(): void {
    if ((this.count + 1) / this.buckets.length <= this.loadFactorThreshold) {
      return;
    }
    const nextCapacity = this.buckets.length * 2;
    const nextBuckets = new Array<HashEntry<K, V> | null>(nextCapacity).fill(null);

    for (let i = 0; i < this.buckets.length; i += 1) {
      let current = this.buckets[i];
      while (current) {
        const nextNode = current.next;
        const idx = this.hash(current.key, nextCapacity);
        current.next = nextBuckets[idx];
        nextBuckets[idx] = current;
        current = nextNode;
      }
    }
    this.buckets = nextBuckets;
  }

  set(key: K, value: V): void {
    this.rehashIfNeeded();
    const idx = this.hash(key, this.buckets.length);
    let current = this.buckets[idx];
    while (current) {
      if (current.key === key) {
        current.value = value;
        return;
      }
      current = current.next;
    }
    this.buckets[idx] = { key, value, next: this.buckets[idx] };
    this.count += 1;
  }

  get(key: K): V | undefined {
    const idx = this.hash(key, this.buckets.length);
    let current = this.buckets[idx];
    while (current) {
      if (current.key === key) {
        return current.value;
      }
      current = current.next;
    }
    return undefined;
  }

  has(key: K): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: K): boolean {
    const idx = this.hash(key, this.buckets.length);
    let current = this.buckets[idx];
    let prev: HashEntry<K, V> | null = null;
    while (current) {
      if (current.key === key) {
        if (prev) {
          prev.next = current.next;
        } else {
          this.buckets[idx] = current.next;
        }
        this.count -= 1;
        return true;
      }
      prev = current;
      current = current.next;
    }
    return false;
  }
}

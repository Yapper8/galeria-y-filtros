import { describe, expect, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';
import { Queue } from '../../src/shared/structures/queue.js';
import { HashTable } from '../../src/shared/structures/hash-table.js';

describe('Estructuras de datos Sprint 3', () => {
  it('DoublyLinkedList inserta al inicio/final, extrae y convierte a arreglo', () => {
    const list = new DoublyLinkedList<number>();
    list.pushBack(2);
    list.pushFront(1);
    list.pushBack(3);

    expect(list.size).toBe(3);
    expect(list.toArray()).toEqual([1, 2, 3]);
    expect(list.popFront()).toBe(1);
    expect(list.popBack()).toBe(3);
    expect(list.toArray()).toEqual([2]);
  });

  it('Queue respeta orden FIFO y tamano', () => {
    const queue = new Queue<string>();
    queue.enqueue('a');
    queue.enqueue('b');
    queue.enqueue('c');

    expect(queue.peek()).toBe('a');
    expect(queue.dequeue()).toBe('a');
    expect(queue.dequeue()).toBe('b');
    expect(queue.size).toBe(1);
  });

  it('HashTable guarda, resuelve colisiones, hace rehash y soporta 10.000 claves', () => {
    const table = new HashTable<string, number>(16);
    for (let i = 0; i < 10_000; i += 1) {
      table.set(`foto_${i}`, i);
    }

    expect(table.size).toBe(10_000);
    expect(table.get('foto_0')).toBe(0);
    expect(table.get('foto_9999')).toBe(9999);
    expect(table.has('foto_5000')).toBe(true);
    expect(table.delete('foto_5000')).toBe(true);
    expect(table.has('foto_5000')).toBe(false);
  });
});

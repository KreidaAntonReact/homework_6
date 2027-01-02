import { IBook } from '@/modules/book/interfaces/book.interfaces';

export class Book implements IBook {
  id: number;
  name: string;
  createAt: Date;
  updateAt: Date;

  constructor(name: string) {
    this.name = name;

    const now = new Date();
    this.createAt = now;
    this.updateAt = now;
  }

  updateUpdateAt(): void {
    this.updateAt = new Date();
  }
}

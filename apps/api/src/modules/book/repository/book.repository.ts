import { Injectable } from '@nestjs/common';

import { Book } from '@/modules/book/entities/book.entity';

@Injectable()
export class BookRepository {
  private books: Book[] = [];
  private nextId = 1;

  create(name: string): Book {
    const book = new Book(this.nextId, name);
    this.nextId += 1;
    this.books.push(book);

    return book;
  }

  findById(id: number): Book | undefined {
    return this.books.find((book) => book.id === id);
  }

  findAll(): Book[] {
    return this.books;
  }
}

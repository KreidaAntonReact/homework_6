import { Injectable } from '@nestjs/common';

import { Book } from '@/modules/book/entities/book.entity';

@Injectable()
export class BookRepository {
  private books: Book[] = [];
  private nextId = 1;

  create(book: Book): Book {
    book.id = this.nextId++;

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

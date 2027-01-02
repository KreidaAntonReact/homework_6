import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateBookDto } from '@/modules/book/dto/create-book.dto';
import { Book } from '@/modules/book/entities/book.entity';
import { BookRepository } from '@/modules/book/repository/book.repository';

@Injectable()
export class BookService {
  constructor(private readonly bookRepository: BookRepository) {}

  create(createBookDto: CreateBookDto): Book {
    const book = new Book(createBookDto.name);

    return this.bookRepository.create(book);
  }

  findAll(): Book[] {
    return this.bookRepository.findAll();
  }

  findById(id: number): Book {
    const book = this.bookRepository.findById(id);

    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }

    return book;
  }
}

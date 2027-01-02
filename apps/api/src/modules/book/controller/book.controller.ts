import { Body, Controller, Get, Param, Post } from '@nestjs/common';

import { CreateBookDto } from '@/modules/book/dto/create-book.dto';
import { BookService } from '@/modules/book/service/book.service';

@Controller('book')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @Post()
  create(@Body() createBookDto: CreateBookDto) {
    return this.bookService.create(createBookDto);
  }

  @Get()
  findAll() {
    return this.bookService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookService.findOne(+id);
  }
}

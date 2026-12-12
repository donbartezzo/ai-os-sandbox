import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import type { ImportResult, NewTask, Task } from '@sandbox/shared';
import { MAX_IMPORT_ITEMS, validateNewTask } from '@sandbox/shared';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  list(): Task[] {
    return this.tasks.list();
  }

  @Post()
  create(@Body() body: NewTask): Task {
    const errors = validateNewTask(body ?? {});
    if (errors.length) throw new BadRequestException(errors);
    return this.tasks.create(body);
  }

  @Post('import')
  import(@Body() body: unknown): ImportResult {
    if (!Array.isArray(body)) {
      throw new BadRequestException('Oczekiwano tablicy zadań');
    }
    if (body.length > MAX_IMPORT_ITEMS) {
      throw new BadRequestException(
        `Najwyżej ${MAX_IMPORT_ITEMS} pozycji w jednym żądaniu`,
      );
    }
    return this.tasks.import(body);
  }

  @Patch(':id/toggle')
  toggle(@Param('id', ParseIntPipe) id: number): Task {
    return this.tasks.toggle(id);
  }
}

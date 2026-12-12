import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import type { NewTask, Task } from '@sandbox/shared';
import { validateNewTask } from '@sandbox/shared';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  list(@Query('archived') archived?: string): Task[] {
    return this.tasks.list(archived === 'true');
  }

  @Post()
  create(@Body() body: NewTask): Task {
    const errors = validateNewTask(body ?? {});
    if (errors.length) throw new BadRequestException(errors);
    return this.tasks.create(body);
  }

  @Patch(':id/toggle')
  toggle(@Param('id', ParseIntPipe) id: number): Task {
    return this.tasks.toggle(id);
  }

  @Patch(':id/archive')
  archive(@Param('id', ParseIntPipe) id: number): Task {
    return this.tasks.archive(id);
  }

  @Patch(':id/unarchive')
  unarchive(@Param('id', ParseIntPipe) id: number): Task {
    return this.tasks.unarchive(id);
  }
}

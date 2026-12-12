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
import { isPriority, validateNewTask } from '@sandbox/shared';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  list(@Query('priority') priority?: string): Task[] {
    if (priority === undefined) return this.tasks.list();
    if (!isPriority(priority)) {
      throw new BadRequestException('Nieprawidłowy priorytet');
    }
    return this.tasks.list(priority);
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
}

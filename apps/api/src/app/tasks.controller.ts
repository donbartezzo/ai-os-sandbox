import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import type {
  DeleteCompletedRequest,
  DeleteCompletedResult,
  NewTask,
  Task,
} from '@sandbox/shared';
import { validateDeleteCompleted, validateNewTask } from '@sandbox/shared';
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

  @Post('delete-completed')
  @HttpCode(200)
  deleteCompleted(@Body() body: DeleteCompletedRequest): DeleteCompletedResult {
    const errors = validateDeleteCompleted(body);
    if (errors.length) throw new BadRequestException(errors);
    return { deleted: this.tasks.deleteCompleted(body.ids) };
  }

  @Patch(':id/toggle')
  toggle(@Param('id', ParseIntPipe) id: number): Task {
    return this.tasks.toggle(id);
  }
}

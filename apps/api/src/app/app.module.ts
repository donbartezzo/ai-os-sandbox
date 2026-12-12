import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TasksRepository } from './tasks.repository';
import { InMemoryTasksRepository } from './in-memory-tasks.repository';

@Module({
  controllers: [TasksController],
  providers: [
    TasksService,
    { provide: TasksRepository, useClass: InMemoryTasksRepository },
  ],
})
export class AppModule {}

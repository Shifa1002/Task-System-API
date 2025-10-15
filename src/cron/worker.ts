import cron from 'node-cron';
import {TaskRepository} from '../repositories';
import {repository} from '@loopback/repository';

export class Worker {
  constructor(
    @repository(TaskRepository)
    public taskRepository: TaskRepository,
  ) {
    this.start();
  }

  start() {
    cron.schedule('0 0 * * *', async () => {
      const overdue = await this.taskRepository.find({
        where: {status: 'pending', due_date: {lt: new Date().toISOString()}},
      });
      console.log(`Found ${overdue.length} overdue tasks`);
    });
  }
}

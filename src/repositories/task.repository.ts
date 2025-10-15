import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {PostgresDataSource} from '../datasources/postgres.datasource';
import {Task} from '../models/task.model';

export class TaskRepository extends DefaultCrudRepository<
  Task,
  typeof Task.prototype.id
> {
  constructor(
    @inject('datasources.postgres') dataSource: PostgresDataSource,
  ) {
    super(Task, dataSource);
  }
}

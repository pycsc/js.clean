/* ************************************************************************** */
/*                                                                            */
/*                                                           +#               */
/*    TaskRepository.ts                                     +##               */
/*                                                        +###+               */
/*    By: lucas <lucas@tsiaraso.com>                   +########+             */
/*                                                         +###+              */
/*    Created: 2025/03/01 15:20:08 by lucas                  ##+              */
/*    Updated: 2025/03/01 15:20:08 by lucas                  #+               */
/*                                                                            */
/* ************************************************************************** */

import { Task } from "../entities/Task";

export class TaskRepository {
    private tasks: Task[] = [];

    add(task: Task): Task {
        this.tasks.push(task);
        return task;
    }

    getAll(): Task[] {
        return this.tasks;
    }
}

/* ************************************************************************** */
/*                                                                            */
/*                                                           +#               */
/*    ListTasks.ts                                          +##               */
/*                                                        +###+               */
/*    By: lucas <lucas@tsiaraso.com>                   +########+             */
/*                                                         +###+              */
/*    Created: 2025/03/01 15:20:08 by lucas                  ##+              */
/*    Updated: 2025/03/01 15:20:08 by lucas                  #+               */
/*                                                                            */
/* ************************************************************************** */

import { TaskRepository } from "../infrastructure/TaskRepository";
import { Task } from "../entities/Task";

export class ListTasks {
    private taskRepository: TaskRepository;

    constructor(taskRepository: TaskRepository) {
        this.taskRepository = taskRepository;
    }

    execute(): Task[] {
        return this.taskRepository.getAll();
    }
}

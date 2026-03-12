/* ************************************************************************** */
/*                                                                            */
/*                                                           +#               */
/*    todo_repository.ts                                    +##               */
/*                                                        +###+               */
/*    By: lucas <lucas@tsiaraso.com>                   +########+             */
/*                                                         +###+              */
/*    Created: 2026/03/12 12:36:33 by lucas                  ##+              */
/*    Updated: 2026/03/12 12:36:33 by lucas                  #+               */
/*                                                                            */
/* ************************************************************************** */

import { Todo } from "../entities/todo";

export interface ITodoRepository {
  getAll(): Todo[];
  getById(id: number): Todo | undefined;
  save(title: string): Todo;
  update(id: number, title: string, done: boolean): Todo | undefined;
  delete(id: number): boolean;
}

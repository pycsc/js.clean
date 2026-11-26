// ************************************************************************** //
//                                                                            //
//                                                            +#              //
//   todo.ts                                                +##               //
//                                                         +###+              //
//   By: lucas <lucas@tsiaraso.com>                      +########+           //
//                                                           +###+            //
//   Created: 2026/03/12 12:36:33 by lucas                   ##+              //
//   Updated: 2026/11/26 14:00:37 by lucas                  #+                //
//                                                                            //
// ************************************************************************** //

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  created_at: string;
}

export function newTodo(id: number, title: string): Todo {
  return {
    id,
    title,
    completed: false,
    created_at: new Date().toISOString(),
  };
}

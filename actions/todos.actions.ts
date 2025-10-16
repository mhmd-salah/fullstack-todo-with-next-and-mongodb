"use server";
import { prisma } from "./../lib/prisma";

export const getTodoListAction = async () => {
  const todos = await prisma.todo.findMany();
  return todos;
};




export const createTodoAction = async ({
  title,
  body,
  completed
}: {
  title: string;
  body?: string | undefined;
  completed: boolean;
}) => {
  await prisma.todo.create({
    data: {
      title,
      body,
    },
  });
};
export const updateTodoAction = async () => {};
export const deleteTodoAction = async () => {};

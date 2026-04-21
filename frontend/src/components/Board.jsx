import React from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import Column from './Column';

const Board = ({ tasks, onDragEnd, onDeleteTask }) => {
  const columns = [
    { id: 'todo', title: 'To Do' },
    { id: 'inprogress', title: 'In Progress' },
    { id: 'done', title: 'Done' }
  ];

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="board-canvas">
        {columns.map((col) => {
          const columnTasks = tasks.filter((task) => task.status === col.id);
          return (
            <Column 
              key={col.id} 
              column={col} 
              tasks={columnTasks} 
              onDeleteTask={onDeleteTask}
            />
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default Board;

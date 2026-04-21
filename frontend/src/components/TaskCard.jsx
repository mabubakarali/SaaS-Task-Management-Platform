import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Trash2 } from 'lucide-react';

const TaskCard = ({ task, index, onDeleteTask }) => {
  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="task-card"
          style={{
            ...provided.draggableProps.style,
            opacity: snapshot.isDragging ? 0.8 : 1,
            transform: snapshot.isDragging ? 'rotate(2deg)' : 'none',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div className="task-title">{task.title}</div>
            <button 
              className="btn-icon" 
              onClick={() => onDeleteTask(task._id)}
              style={{ padding: '0.2rem' }}
              title="Delete Task"
            >
              <Trash2 size={16} />
            </button>
          </div>
          {task.description && <div className="task-desc">{task.description}</div>}
          <div style={{ marginTop: '0.75rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
            Created: {new Date(task.createdAt).toLocaleDateString()}
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import Stamp from '../components/Stamp';

const emptyTask = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' };
const priorityTone = { low: 'neutral', medium: 'amber', high: 'clay' };

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState(emptyTask);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const [p, t] = await Promise.all([api.get(`/projects/${id}`), api.get(`/tasks?project=${id}`)]);
    setProject(p.data);
    setTasks(t.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [id]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    await api.post('/tasks', { ...taskForm, project: id });
    setTaskForm(emptyTask);
    setShowTaskForm(false);
    load();
  };

  const handleStatusChange = async (taskId, status) => {
    await api.put(`/tasks/${taskId}`, { status });
    load();
  };

  const handleDeleteTask = async (taskId) => {
    await api.delete(`/tasks/${taskId}`);
    load();
  };

  if (loading) return <p className="text-ink-400 text-sm">Loading project…</p>;
  if (!project) return <p className="text-ink-400 text-sm">Project not found.</p>;

  const columns = ['todo', 'in_progress', 'done'];
  const columnLabels = { todo: 'To do', in_progress: 'In progress', done: 'Done' };
  const statusTone = { active: 'forest', on_hold: 'amber', completed: 'neutral' };

  return (
    <div>
      <div className="mb-7">
        <p className="text-[11px] font-mono uppercase tracking-widest text-forest-600 mb-1.5">
          {project.client?.name}
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="font-display text-3xl text-ink-900">{project.name}</h1>
          <Stamp tone={statusTone[project.status]}>{project.status.replace('_', ' ')}</Stamp>
        </div>
        <p className="text-sm font-mono text-ink-600 mt-1.5">${project.hourlyRate}/hr</p>
        {project.description && <p className="text-sm text-ink-600 mt-2 max-w-xl">{project.description}</p>}
      </div>

      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-lg text-ink-900">Tasks</h2>
        <button
          onClick={() => setShowTaskForm(!showTaskForm)}
          className="bg-forest-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-forest-600 transition"
        >
          {showTaskForm ? 'Cancel' : '+ New task'}
        </button>
      </div>

      {showTaskForm && (
        <form
          onSubmit={handleAddTask}
          className="bg-card border border-ink-100 rounded-xl p-5 shadow-card mb-6 grid sm:grid-cols-2 gap-3"
        >
          <input required placeholder="Task title" className="field" value={taskForm.title} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} />
          <select className="field" value={taskForm.priority} onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}>
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
          <input type="date" className="field" value={taskForm.dueDate} onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })} />
          <textarea placeholder="Description" className="field sm:col-span-2" value={taskForm.description} onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })} />
          <button className="sm:col-span-2 bg-forest-500 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-forest-600 transition">
            Add task
          </button>
        </form>
      )}

      <div className="grid sm:grid-cols-3 gap-4">
        {columns.map((col) => (
          <div key={col} className="bg-ink-100/60 rounded-xl p-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-ink-600 mb-3 px-1">
              {columnLabels[col]} · {tasks.filter((t) => t.status === col).length}
            </h3>
            <div className="space-y-2">
              {tasks.filter((t) => t.status === col).map((t) => (
                <div key={t._id} className="bg-card rounded-lg p-3 shadow-card">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-ink-900">{t.title}</p>
                    <Stamp tone={priorityTone[t.priority]}>{t.priority}</Stamp>
                  </div>
                  {t.description && <p className="text-xs text-ink-500 mt-1.5">{t.description}</p>}
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-ink-100">
                    <select
                      value={t.status}
                      onChange={(e) => handleStatusChange(t._id, e.target.value)}
                      className="text-xs border border-ink-200 rounded px-1.5 py-0.5 bg-white"
                    >
                      <option value="todo">To do</option>
                      <option value="in_progress">In progress</option>
                      <option value="done">Done</option>
                    </select>
                    <button onClick={() => handleDeleteTask(t._id)} className="text-xs text-clay-500 hover:text-clay-600">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {tasks.filter((t) => t.status === col).length === 0 && (
                <p className="text-xs text-ink-400 px-1">No tasks</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetail;
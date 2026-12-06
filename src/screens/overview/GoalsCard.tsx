import { Plus } from 'lucide-react'
import { useId } from 'react'
import { Card } from '../../components/ui/Card'
import { IconButton } from '../../components/ui/IconButton'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { initialTasks } from '../../data/mockData'
import { useStoredState } from '../../hooks/useStoredState'
import type { Task } from '../../types'

const isTaskList = (value: unknown): value is Task[] =>
  Array.isArray(value) &&
  value.every(
    (task) => typeof task?.id === 'string' && typeof task.label === 'string' && typeof task.done === 'boolean',
  )

export function GoalsCard() {
  const [tasks, setTasks] = useStoredState<Task[]>('studiekompas-tasks', initialTasks, isTaskList)
  const inputId = useId()
  const doneCount = tasks.filter((task) => task.done).length
  const summary = `${doneCount} van ${tasks.length}`
  const percentage = tasks.length ? (doneCount / tasks.length) * 100 : 0

  const toggleTask = (id: string) =>
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))

  // React maakt het formulier na de action zelf weer leeg
  const addTask = (data: FormData) => {
    const label = String(data.get('task')).trim()
    if (label) setTasks((current) => [...current, { id: crypto.randomUUID(), label, done: false }])
  }

  return (
    <Card title="Weekdoelen" className="overview__goals">
      <div className="goals__progress">
        <ProgressBar
          value={percentage}
          label="Voortgang weekdoelen"
          valueText={`${summary} taken afgewerkt`}
          tone="success"
        />
        <p aria-live="polite">
          {summary}
          <span className="visually-hidden"> taken afgewerkt</span>
        </p>
      </div>

      <ul role="list" className="task-list">
        {tasks.map((task) => (
          <li key={task.id}>
            <label className="task">
              <input
                type="checkbox"
                className="visually-hidden"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <svg className="task__box" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="1" y="1" width="22" height="22" rx="4" />
                <path d="m6 12.5 4 4 8-9" pathLength="1" />
              </svg>
              <span>
                <span className="task__label">{task.label}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>

      <form className="task-form" action={addTask}>
        <label htmlFor={inputId} className="visually-hidden">
          Nieuwe taak
        </label>
        <input id={inputId} name="task" type="text" placeholder="Nieuwe taak…" required maxLength={80} autoComplete="off" />
        <IconButton type="submit" icon={Plus} label="Taak toevoegen" />
      </form>
    </Card>
  )
}

'use client'

import { useState } from 'react'

const workflows = [
  {
    id: 'build',
    label: 'Build',
    stages: [
      ['Project brief', 'Define the users, goal, and data sources.'],
      ['AI application', 'Connect the interface, model, and business data.'],
      ['Tested release', 'Check answer quality and launch the product.'],
    ],
  },
  {
    id: 'automate',
    label: 'Automate',
    stages: [
      ['Incoming request', 'Collect an enquiry, document, or form submission.'],
      ['Workflow routing', 'Extract details and send uncertain cases for review.'],
      ['Business tools', 'Update the right system and notify the team.'],
    ],
  },
  {
    id: 'rescue',
    label: 'Rescue',
    stages: [
      ['Existing codebase', 'Inspect the project, errors, and last working build.'],
      ['Diagnosis and repair', 'Fix the underlying issue and verify critical flows.'],
      ['Production release', 'Validate the build and hand over the working project.'],
    ],
  },
]

const stageIcons = [
  'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6',
  'M12 2v4m0 12v4M2 12h4m12 0h4M8 8h8v8H8z',
  'M12 3 4 7v10l8 4 8-4V7l-8-4ZM4 7l8 4 8-4m-8 4v10',
]

export default function HeroWorkflow() {
  const [selected, setSelected] = useState('build')
  const [replay, setReplay] = useState(0)
  const workflow = workflows.find(({ id }) => id === selected)

  return (
    <figure lang="en" dir="ltr" className="studio-hero-art mx-auto w-full max-w-md rounded-3xl p-4 sm:p-6">
      <figcaption className="text-base font-bold text-white">How your project moves forward</figcaption>
      <div role="group" aria-label="Choose a project workflow" className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-slate-950/50 p-1">
        {workflows.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            aria-controls="hero-workflow-stages"
            onClick={() => setSelected(id)}
            className={`min-h-10 rounded-lg px-1 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200 ${selected === id ? 'bg-cyan-200 text-slate-950' : 'text-slate-200 hover:bg-white/10'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div id="hero-workflow-stages" aria-live="polite" aria-atomic="true" className="mt-4">
        <ol key={selected + ':' + replay} className="studio-flow">
          {workflow.stages.map(([title, description], index) => (
            <li key={title} className="studio-flow-step">
              <div className="studio-flow-card relative flex items-start gap-3 rounded-xl border border-white/15 bg-slate-950/65 p-3 sm:p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                  <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={stageIcons[index]} />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{title}</p>
                  <p className="mt-1 text-sm leading-5 text-slate-300">{description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <button
        type="button"
        onClick={() => setReplay((count) => count + 1)}
        className="studio-flow-replay mt-4 rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold text-cyan-100 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200"
      >
        Run example
      </button>
    </figure>
  )
}

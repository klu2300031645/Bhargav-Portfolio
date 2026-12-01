import { useState } from 'react'
import { Terminal as TerminalIcon } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { portfolio } from '../data/portfolioData.js'

const commandHelp = 'Available commands: help, about, skills, projects, education, contact, clear'

function getResponse(command) {
  switch (command.trim().toLowerCase()) {
    case 'help': return commandHelp
    case 'about': return `${portfolio.name} — ${portfolio.title}. ${portfolio.summary}`
    case 'skills': return portfolio.skills.map(({ category, items }) => `${category}: ${items.join(', ')}`).join('\n')
    case 'projects': return portfolio.projects.map(({ title, description }) => `${title}: ${description}`).join('\n')
    case 'education': return portfolio.education.map(({ degree, institution, result }) => `${degree} · ${institution} · ${result}`).join('\n')
    case 'contact': return `Email: ${portfolio.email} | Phone: ${portfolio.phone}`
    default: return `Command not found: ${command}. Type "help" to see available commands.`
  }
}

function Terminal() {
  const [command, setCommand] = useState('')
  const [history, setHistory] = useState([{ command: 'help', response: commandHelp }])

  function submitCommand(event) {
    event.preventDefault()
    const currentCommand = command.trim()
    if (!currentCommand) return
    if (currentCommand.toLowerCase() === 'clear') {
      setHistory([])
      setCommand('')
      return
    }
    setHistory((entries) => [...entries, { command: currentCommand, response: getResponse(currentCommand) }])
    setCommand('')
  }

  return (
    <section className="section section-anchor terminal-section" id="terminal">
      <div className="container">
        <SectionHeading eyebrow="A little interaction" title="Curious? Ask the terminal." description="Try a command to explore the portfolio without leaving the page." centered />
        <div className="terminal-window">
          <div className="terminal-topbar"><div className="terminal-dots"><i /><i /><i /></div><span><TerminalIcon size={14} /> bhargav@portfolio: ~</span><span /></div>
          <div className="terminal-body" aria-live="polite">
            {history.map((entry, index) => (
              <div className="terminal-entry" key={`${entry.command}-${index}`}>
                <p className="terminal-command"><span>visitor@bhargav</span>:~$ {entry.command}</p>
                <p className="terminal-response">{entry.response}</p>
              </div>
            ))}
            <form className="terminal-form" onSubmit={submitCommand}>
              <label htmlFor="terminal-command"><span>visitor@bhargav</span>:~$</label>
              <input id="terminal-command" value={command} onChange={(event) => setCommand(event.target.value)} autoComplete="off" spellCheck="false" aria-label="Enter terminal command" />
              <button className="sr-only" type="submit">Run command</button>
            </form>
          </div>
        </div>
        <p className="terminal-hint">Try: <button type="button" onClick={() => setCommand('skills')}>skills</button> · <button type="button" onClick={() => setCommand('projects')}>projects</button> · <button type="button" onClick={() => setCommand('clear')}>clear</button></p>
      </div>
    </section>
  )
}

export default Terminal

import {
  AgentsIcon,
  AIModelsIcon,
  LibraryIcon,
  PublishedIcon,
  MachinesIcon,
  QueuesIcon,
  TriggersIcon,
  JobsIcon,
  ExecutionsIcon,
  VaultIcon,
  KnowledgeBaseIcon,
  KeyStoreIcon,
  TenantIcon,
  IntegrationsIcon,
} from '../icons/Icons'

const myProjects = [
  { label: 'Agents', icon: AgentsIcon },
  { label: 'AI Models', icon: AIModelsIcon },
  { label: 'Library', icon: LibraryIcon },
]

const orchestratorLinks = [
  { label: 'Published', icon: PublishedIcon },
  { label: 'Machines', icon: MachinesIcon },
  { label: 'Queues', icon: QueuesIcon },
  { label: 'Triggers', icon: TriggersIcon },
  { label: 'Jobs', icon: JobsIcon },
  { label: 'Executions', icon: ExecutionsIcon },
  { label: 'Vault', icon: VaultIcon },
  { label: 'Knowledge Base', icon: KnowledgeBaseIcon, active: true },
  { label: 'Key Store', icon: KeyStoreIcon },
]

const adminLinks = [
  { label: 'Tenant', icon: TenantIcon },
  { label: 'Integrations', icon: IntegrationsIcon },
]

function NavItem({ label, icon: Icon, active = false }) {
  return (
    <li>
      <span className={`sidebar-link ${active ? 'active' : ''}`}>
        <Icon />
        <span>{label}</span>
      </span>
    </li>
  )
}

function NavSection({ title, items }) {
  return (
    <div>
      <p className="sidebar-section-label">{title}</p>
      <ul className="space-y-0.5">
        {items.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </ul>
    </div>
  )
}

function Sidebar() {
  return (
    <aside className="w-52 bg-white border-r border-gray-200 flex flex-col shrink-0 overflow-y-auto">
      <nav className="flex-1 px-2 py-3">
        <NavSection title="My Projects" items={myProjects} />
        <NavSection title="Orchestrator" items={orchestratorLinks} />
        <NavSection title="Admin" items={adminLinks} />
      </nav>
    </aside>
  )
}

export default Sidebar

import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleDollarSign,
  ClipboardCheck,
  CreditCard,
  Download,
  Edit3,
  FileSignature,
  Filter,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { formatPrice, products as catalogProducts } from '../data/siteData'
import { t } from '../data/translations'

const STORAGE = {
  products: 'laminor_products',
  clients: 'laminor_admin_clients',
  projects: 'laminor_admin_projects',
  leads: 'laminor_admin_leads',
  finance: 'laminor_admin_finance',
  contracts: 'laminor_admin_contracts',
  calendar: 'laminor_admin_calendar',
  messages: 'laminor_admin_messages',
  tasks: 'laminor_admin_tasks',
  employees: 'laminor_admin_employees',
  theme: 'laminor_admin_theme',
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'projects', label: 'Projects', icon: BriefcaseBusiness },
  { id: 'leads', label: 'Leads', icon: UserPlus },
  { id: 'finance', label: 'Finance', icon: CircleDollarSign },
  { id: 'contracts', label: 'Contracts', icon: FileSignature },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'tasks', label: 'Tasks', icon: ClipboardCheck },
  { id: 'employees', label: 'Employees', icon: ShieldCheck },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const entityMeta = {
  clients: { title: 'Clients', singular: 'client', icon: Users, empty: 'No clients yet. Add your first CRM account.' },
  projects: { title: 'Projects', singular: 'project', icon: BriefcaseBusiness, empty: 'No projects yet. Create a project when work starts.' },
  leads: { title: 'Leads', singular: 'lead', icon: UserPlus, empty: 'No leads yet. Add incoming requests here.' },
  finance: { title: 'Finance', singular: 'payment', icon: CircleDollarSign, empty: 'No payments yet. Add invoices and paid transactions.' },
  contracts: { title: 'Contracts', singular: 'contract', icon: FileSignature, empty: 'No contracts yet. Store signed and pending contracts.' },
  calendar: { title: 'Calendar', singular: 'meeting', icon: CalendarDays, empty: 'No meetings yet. Schedule today’s work.' },
  messages: { title: 'Messages', singular: 'message', icon: MessageSquare, empty: 'No messages yet. Customer conversations will appear here.' },
  tasks: { title: 'Tasks', singular: 'task', icon: ClipboardCheck, empty: 'No tasks yet. Add operations tasks for the team.' },
  employees: { title: 'Employees', singular: 'employee', icon: ShieldCheck, empty: 'No employees yet. Invite your team.' },
}

const productTags = [
  'Waterproof',
  'Heat-resistant',
  'EIR Surface',
  'U-Groove',
  'Durable',
  'Wax Coating',
  'Easy Care',
  'Premium Touch',
  'Designer',
  'Green Core',
  'Wide Format',
  'Luxury',
  'Sync Surface',
  'French Pattern',
  'Premium',
  'Flagship',
]

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

function safeJson(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    if (!saved) return fallback
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : fallback
  } catch (error) {
    console.error(`Could not parse ${key}`, error)
    localStorage.removeItem(key)
    return fallback
  }
}

function normalizeProduct(product, index) {
  const fallback = catalogProducts[index % catalogProducts.length] || {}

  return {
    ...fallback,
    ...product,
    id: product?.id ?? fallback.id ?? index + 1,
    name: product?.name || fallback.name || 'Untitled product',
    category: product?.category || fallback.category || 'Classic',
    dims: product?.dims || fallback.dims || '1220x240x8 mm',
    thickness: product?.thickness || fallback.thickness || '8 mm',
    price: Number(product?.price ?? fallback.price ?? 0),
    density: product?.density || fallback.density || '',
    rating: product?.rating || fallback.rating || 'AC5 / 33 klass',
    summary: product?.summary || fallback.summary || '',
    tags: Array.isArray(product?.tags) ? product.tags : fallback.tags || [],
    stock: Number(product?.stock ?? fallback.stock ?? 0),
    badge: product?.badge || fallback.badge || '',
    image: product?.image || fallback.image,
    colors: Array.isArray(product?.colors) ? product.colors : fallback.colors || ['#10B981'],
  }
}

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => safeJson(key, fallback))

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

function makeSparkline(values) {
  const safe = values.length > 1 ? values : [0, values[0] || 0]
  const min = Math.min(...safe)
  const max = Math.max(...safe)

  return safe
    .map((value, index) => {
      const x = (index / (safe.length - 1)) * 112
      const y = 44 - ((value - min) / Math.max(max - min, 1)) * 34
      return `${x},${y}`
    })
    .join(' ')
}

function csvExport(filename, rows) {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell ?? '').replaceAll('"', '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function EmptyState({ icon: Icon, title, text, action, onAction }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center dark:border-white/10 dark:bg-white/[0.03]">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
        <Icon size={22} />
      </span>
      <h3 className="mt-4 text-sm font-black text-slate-950 dark:text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p>
      {action && (
        <button onClick={onAction} className="mt-5 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-black text-white transition hover:bg-emerald-600 dark:bg-white dark:text-slate-950">
          {action}
        </button>
      )}
    </div>
  )
}

function KpiCard({ item }) {
  const Icon = item.icon
  const positive = item.trend >= 0

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#111827]">
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
          <Icon size={21} />
        </span>
        <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-black', positive ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600')}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(item.trend)}%
        </span>
      </div>
      <p className="mt-5 text-xs font-black uppercase text-slate-500 dark:text-slate-400">{item.label}</p>
      <div className="mt-2 flex items-end justify-between gap-4">
        <strong className="text-3xl font-black tracking-tight text-slate-950 dark:text-white">{item.value}</strong>
        <svg viewBox="0 0 112 50" className="h-12 w-28">
          <polyline points={makeSparkline(item.spark)} fill="none" stroke={positive ? '#10B981' : '#EF4444'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </motion.div>
  )
}

function SimpleChart({ title, subtitle, values, color = '#10B981', type = 'area' }) {
  const points = makeSparkline(values)
  const bars = values.length ? values : [0]
  const max = Math.max(...bars, 1)

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#111827]">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-black text-slate-950 dark:text-white">{title}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        <span className="rounded-xl border border-slate-200 p-2 text-slate-400 dark:border-white/10">
          <MoreHorizontal size={18} />
        </span>
      </div>
      <div className="h-72 rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
        {type === 'bar' ? (
          <div className="flex h-full items-end gap-3">
            {bars.map((value, index) => (
              <div key={`${value}-${index}`} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t-xl" style={{ height: `${Math.max(8, (value / max) * 210)}px`, backgroundColor: color }} />
                <span className="text-[10px] font-bold text-slate-400">{index + 1}</span>
              </div>
            ))}
          </div>
        ) : (
          <svg viewBox="0 0 112 50" preserveAspectRatio="none" className="h-full w-full overflow-visible">
            <polyline points={points} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  )
}

function ProductForm({ formData, setFormData, editingProduct, onSubmit, onCancel }) {
  const change = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const toggleTag = (tag) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter((item) => item !== tag) : [...prev.tags, tag],
    }))
  }

  return (
    <motion.form initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#111827]">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-black text-slate-950 dark:text-white">{editingProduct ? 'Edit product' : 'Add product'}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Product management lives only inside admin Products.</p>
        </div>
        <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 p-2 text-slate-500 dark:border-white/10">
          <X size={18} />
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[
          ['name', 'Name', 'Natural Oak 161'],
          ['dims', 'Dimensions', '1220x240x8 mm'],
          ['price', 'Price', '118000'],
          ['stock', 'Stock', '26'],
          ['density', 'Density', 'HDF / 860 kg/m3'],
          ['rating', 'Rating', 'AC5 / 33 klass'],
        ].map(([name, label, placeholder]) => (
          <label key={name} className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
            {label}
            <input name={name} value={formData[name]} onChange={change} type={name === 'price' || name === 'stock' ? 'number' : 'text'} placeholder={placeholder} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-white/10 dark:bg-white/5" />
          </label>
        ))}
        <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          Category
          <select name="category" value={formData.category} onChange={change} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-white/10 dark:bg-[#172033]">
            <option value="Classic">Classic</option>
            <option value="Comfort">Comfort</option>
            <option value="Grand">Grand</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          Thickness
          <select name="thickness" value={formData.thickness} onChange={change} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-white/10 dark:bg-[#172033]">
            <option value="8 mm">8 mm</option>
            <option value="10 mm">10 mm</option>
            <option value="12 mm">12 mm</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          Badge
          <select name="badge" value={formData.badge} onChange={change} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-white/10 dark:bg-[#172033]">
            <option value="">None</option>
            <option value="new">New</option>
            <option value="hot">Hot</option>
            <option value="sale">Sale</option>
            <option value="eco">Eco</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700 md:col-span-2 xl:col-span-3 dark:text-slate-200">
          Summary
          <textarea name="summary" value={formData.summary} onChange={change} rows="3" className="resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-white/10 dark:bg-white/5" />
        </label>
        <div className="md:col-span-2 xl:col-span-3">
          <p className="mb-3 text-sm font-bold text-slate-700 dark:text-slate-200">Tags</p>
          <div className="flex flex-wrap gap-2">
            {productTags.map((tag) => (
              <button key={tag} type="button" onClick={() => toggleTag(tag)} className={cn('rounded-full border px-3 py-1.5 text-xs font-bold transition', formData.tags.includes(tag) ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-emerald-500 dark:border-white/10 dark:bg-white/5')}>
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-black text-white shadow-[0_16px_30px_rgba(16,185,129,0.25)] transition hover:bg-emerald-600">
          {editingProduct ? 'Save changes' : 'Add product'}
        </button>
        <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5">
          Cancel
        </button>
      </div>
    </motion.form>
  )
}

function GenericForm({ meta, data, setData, onSubmit, onCancel }) {
  const update = (event) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <motion.form initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#111827]">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-black text-slate-950 dark:text-white">Add {meta.singular}</h2>
        <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 p-2 text-slate-500 dark:border-white/10"><X size={18} /></button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          Name
          <input name="name" value={data.name} onChange={update} required className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-white/5" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          Status
          <select name="status" value={data.status} onChange={update} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-[#172033]">
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="paid">Paid</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          Amount
          <input name="amount" value={data.amount} onChange={update} type="number" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-white/5" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          Due date
          <input name="dueDate" value={data.dueDate} onChange={update} type="date" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-white/5" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700 md:col-span-2 dark:text-slate-200">
          Note
          <textarea name="note" value={data.note} onChange={update} rows="3" className="resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-white/5" />
        </label>
      </div>
      <div className="mt-6 flex gap-3">
        <button className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-black text-white">Save</button>
        <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold dark:border-white/10">Cancel</button>
      </div>
    </motion.form>
  )
}

function AdminPage() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const { language, toggleLanguage } = useLanguage()
  const navigate = useNavigate()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem(STORAGE.theme) === 'dark')
  const [activeNav, setActiveNav] = useState('dashboard')
  const [commandOpen, setCommandOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [globalSearch, setGlobalSearch] = useState('')
  const [products, setProducts] = useState(() => safeJson(STORAGE.products, catalogProducts).map(normalizeProduct))
  const [clients, setClients] = useStoredState(STORAGE.clients, [])
  const [projects, setProjects] = useStoredState(STORAGE.projects, [])
  const [leads, setLeads] = useStoredState(STORAGE.leads, [])
  const [finance, setFinance] = useStoredState(STORAGE.finance, [])
  const [contracts, setContracts] = useStoredState(STORAGE.contracts, [])
  const [calendar, setCalendar] = useStoredState(STORAGE.calendar, [])
  const [messages, setMessages] = useStoredState(STORAGE.messages, [])
  const [tasks, setTasks] = useStoredState(STORAGE.tasks, [])
  const [employees, setEmployees] = useStoredState(STORAGE.employees, [])
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [selectedRows, setSelectedRows] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sortKey, setSortKey] = useState('name')
  const [page, setPage] = useState(1)
  const [showPrice, setShowPrice] = useState(true)
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Classic',
    dims: '',
    thickness: '8 mm',
    price: '',
    density: '',
    rating: 'AC5 / 33 klass',
    summary: '',
    tags: [],
    stock: '',
    badge: 'new',
  })
  const [entityForm, setEntityForm] = useState({ name: '', status: 'active', amount: '', dueDate: '', note: '' })

  const entityStores = {
    clients: [clients, setClients],
    projects: [projects, setProjects],
    leads: [leads, setLeads],
    finance: [finance, setFinance],
    contracts: [contracts, setContracts],
    calendar: [calendar, setCalendar],
    messages: [messages, setMessages],
    tasks: [tasks, setTasks],
    employees: [employees, setEmployees],
  }

  useEffect(() => {
    if (isAuthenticated && !isAdmin()) navigate('/profile')
    if (!isAuthenticated) navigate('/profile')
  }, [isAuthenticated, isAdmin, navigate])

  useEffect(() => {
    localStorage.setItem(STORAGE.theme, darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem(STORAGE.products, JSON.stringify(products))
  }, [products])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const handler = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
      if (event.key === 'Escape') {
        setCommandOpen(false)
        setNotificationOpen(false)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const crm = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10)
    const revenue = finance.filter((item) => item.status === 'paid').reduce((sum, item) => sum + Number(item.amount || 0), 0)
    const duePayments = finance.filter((item) => item.status !== 'paid').reduce((sum, item) => sum + Number(item.amount || 0), 0)
    const conversion = leads.length ? Math.round((clients.length / leads.length) * 100) : 0

    return {
      revenue,
      duePayments,
      conversion,
      meetingsToday: calendar.filter((item) => item.dueDate === today).length,
      tasksPending: tasks.filter((item) => item.status !== 'completed').length,
      contractsExpiring: contracts.filter((item) => item.dueDate && item.dueDate <= today && item.status !== 'completed').length,
      inventoryValue: products.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.stock || 0), 0),
      activeClients: clients.filter((item) => item.status === 'active').length,
      completedProjects: projects.filter((item) => item.status === 'completed').length,
    }
  }, [calendar, clients, contracts, finance, leads, products, projects, tasks])

  const kpis = useMemo(() => [
    { label: t('admin_total_clients', language), value: clients.length, trend: clients.length ? 100 : 0, icon: Users, spark: [0, clients.length] },
    { label: t('admin_active_clients', language), value: crm.activeClients, trend: crm.activeClients ? 100 : 0, icon: Activity, spark: [0, crm.activeClients] },
    { label: t('admin_revenue', language), value: `$${crm.revenue.toLocaleString('en-US')}`, trend: crm.revenue ? 100 : 0, icon: CircleDollarSign, spark: [0, crm.revenue] },
    { label: t('admin_new_leads', language), value: leads.length, trend: leads.length ? 100 : 0, icon: UserPlus, spark: [0, leads.length] },
    { label: t('admin_completed_projects', language), value: crm.completedProjects, trend: crm.completedProjects ? 100 : 0, icon: CheckCircle2, spark: [0, crm.completedProjects] },
    { label: t('admin_conversion_rate', language), value: `${crm.conversion}%`, trend: crm.conversion, icon: ArrowUpRight, spark: [0, crm.conversion] },
  ], [language, clients.length, crm.activeClients, crm.revenue, leads.length, crm.completedProjects, crm.conversion])

  const overviewItems = useMemo(() => [
    { label: t('admin_meetings_today', language), value: crm.meetingsToday, icon: CalendarDays, tone: 'text-sky-500 bg-sky-500/10', nav: 'calendar' },
    { label: t('admin_tasks_pending', language), value: crm.tasksPending, icon: ClipboardCheck, tone: 'text-amber-500 bg-amber-500/10', nav: 'tasks' },
    { label: t('admin_contracts_expiring', language), value: crm.contractsExpiring, icon: FileSignature, tone: 'text-rose-500 bg-rose-500/10', nav: 'contracts' },
    { label: t('admin_payments_due', language), value: `$${crm.duePayments.toLocaleString('en-US')}`, icon: CreditCard, tone: 'text-emerald-500 bg-emerald-500/10', nav: 'finance' },
  ], [language, crm.meetingsToday, crm.tasksPending, crm.contractsExpiring, crm.duePayments])

  const activityItems = useMemo(() => {
    const rows = [
      ...clients.map((item) => ({ ...item, source: 'Client', color: 'bg-emerald-500' })),
      ...projects.map((item) => ({ ...item, source: 'Project', color: 'bg-sky-500' })),
      ...contracts.map((item) => ({ ...item, source: 'Contract', color: 'bg-violet-500' })),
      ...finance.map((item) => ({ ...item, source: 'Finance', color: 'bg-amber-500' })),
      ...employees.map((item) => ({ ...item, source: 'Employee', color: 'bg-rose-500' })),
    ]
    return rows.sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 5)
  }, [clients, contracts, employees, finance, projects])

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const text = [product.name, product.category, product.dims, product.badge].filter(Boolean).join(' ').toLowerCase()
        return text.includes(searchTerm.toLowerCase()) && (categoryFilter === 'All' || product.category === categoryFilter)
      })
      .sort((a, b) => {
        if (sortKey === 'price') return Number(b.price) - Number(a.price)
        if (sortKey === 'stock') return Number(b.stock) - Number(a.stock)
        return String(a.name).localeCompare(String(b.name))
      })
  }, [categoryFilter, products, searchTerm, sortKey])

  const pageSize = 6
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize))
  const visibleProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize)
  const allVisibleSelected = visibleProducts.length > 0 && visibleProducts.every((item) => selectedRows.includes(item.id))

  const activeMeta = entityMeta[activeNav]
  const activeStore = entityStores[activeNav]
  const activeRows = activeStore?.[0] || []
  const filteredRows = activeRows.filter((row) => [row.name, row.status, row.note].join(' ').toLowerCase().includes(searchTerm.toLowerCase()))
  const currentTitle = navItems.find((item) => item.id === activeNav)?.label || 'Dashboard'

  const resetProductForm = () => {
    setProductForm({
      name: '',
      category: 'Classic',
      dims: '',
      thickness: '8 mm',
      price: '',
      density: '',
      rating: 'AC5 / 33 klass',
      summary: '',
      tags: [],
      stock: '',
      badge: 'new',
    })
    setEditingProduct(null)
    setShowForm(false)
  }

  const openCreate = (target = activeNav) => {
    setActiveNav(target === 'dashboard' || target === 'analytics' || target === 'settings' ? 'leads' : target)
    setSearchTerm('')
    setSelectedRows([])
    setEditingProduct(null)
    setEntityForm({ name: '', status: 'active', amount: '', dueDate: '', note: '' })
    setShowForm(true)
  }

  const handleNav = (id) => {
    setActiveNav(id)
    setShowForm(false)
    setSelectedRows([])
    setSearchTerm('')
    setPage(1)
    setMobileSidebarOpen(false)
  }

  const saveProduct = (event) => {
    event.preventDefault()
    if (!productForm.name || !productForm.price || !productForm.stock) {
      setToast('Name, price and stock are required')
      return
    }

    if (editingProduct) {
      setProducts((items) => items.map((item) => (item.id === editingProduct.id ? normalizeProduct({ ...item, ...productForm, price: Number(productForm.price), stock: Number(productForm.stock) }, 0) : item)))
      setToast('Product updated')
    } else {
      setProducts((items) => [...items, normalizeProduct({ id: Date.now(), ...productForm, price: Number(productForm.price), stock: Number(productForm.stock), image: catalogProducts[0]?.image }, 0)])
      setToast('Product added')
    }
    resetProductForm()
  }

  const saveEntity = (event) => {
    event.preventDefault()
    if (!activeStore || !entityForm.name.trim()) return
    const [, setter] = activeStore
    setter((items) => [{ id: Date.now(), ...entityForm, amount: Number(entityForm.amount || 0), createdAt: new Date().toISOString() }, ...items])
    setToast(`${activeMeta.singular} added`)
    setShowForm(false)
  }

  const editProduct = (product) => {
    setEditingProduct(product)
    setProductForm({
      name: product.name,
      category: product.category,
      dims: product.dims,
      thickness: product.thickness,
      price: String(product.price),
      density: product.density,
      rating: product.rating,
      summary: product.summary,
      tags: product.tags || [],
      stock: String(product.stock),
      badge: product.badge || '',
    })
    setShowForm(true)
  }

  const exportCurrent = () => {
    if (activeNav === 'products') {
      csvExport('laminor-products.csv', [['Name', 'Category', 'Price', 'Stock', 'Status'], ...filteredProducts.map((item) => [item.name, item.category, item.price, item.stock, item.badge || 'live'])])
    } else if (activeStore) {
      csvExport(`laminor-${activeNav}.csv`, [['Name', 'Status', 'Amount', 'Due date', 'Note'], ...filteredRows.map((item) => [item.name, item.status, item.amount, item.dueDate, item.note])])
    } else {
      csvExport('laminor-dashboard.csv', [['Metric', 'Value'], ...kpis.map((item) => [item.label, item.value])])
    }
    setToast('CSV exported')
  }

  const deleteSelected = () => {
    if (activeNav === 'products') {
      setProducts((items) => items.filter((item) => !selectedRows.includes(item.id)))
    } else if (activeStore) {
      activeStore[1]((items) => items.filter((item) => !selectedRows.includes(item.id)))
    }
    setToast(`${selectedRows.length} selected rows deleted`)
    setSelectedRows([])
  }

  const deleteOne = () => {
    if (!deleteTarget) return
    if (deleteTarget.section === 'products') {
      setProducts((items) => items.filter((item) => item.id !== deleteTarget.id))
    } else if (entityStores[deleteTarget.section]) {
      entityStores[deleteTarget.section][1]((items) => items.filter((item) => item.id !== deleteTarget.id))
    }
    setToast('Deleted')
    setDeleteTarget(null)
  }

  const toggleVisibleProducts = () => {
    if (allVisibleSelected) {
      setSelectedRows((rows) => rows.filter((id) => !visibleProducts.some((item) => item.id === id)))
    } else {
      setSelectedRows((rows) => [...new Set([...rows, ...visibleProducts.map((item) => item.id)])])
    }
  }

  const runCommand = (id) => {
    handleNav(id)
    setCommandOpen(false)
  }

  if (!isAuthenticated || !isAdmin()) return null

  const sidebar = (
    <aside className={cn('flex h-full flex-col border-r border-slate-200 bg-white/90 backdrop-blur-xl transition-all duration-300 dark:border-white/10 dark:bg-[#0F172A]/95', sidebarCollapsed ? 'w-[88px]' : 'w-[280px]')}>
      <div className="flex h-16 items-center justify-between px-4">
        <button onClick={() => handleNav('dashboard')} className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-sm font-black text-white shadow-[0_14px_28px_rgba(16,185,129,0.24)]">L</span>
          {!sidebarCollapsed && (
            <span className="min-w-0 text-left">
              <span className="block text-sm font-black text-slate-950 dark:text-white">Laminor CRM</span>
              <span className="block text-xs font-semibold text-slate-500">Admin Console</span>
            </span>
          )}
        </button>
        <button onClick={() => setSidebarCollapsed((value) => !value)} className="hidden rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 lg:block dark:hover:bg-white/5">
          {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = activeNav === item.id
          return (
            <button key={item.id} onClick={() => handleNav(item.id)} className={cn('group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition', active ? 'bg-slate-950 text-white shadow-[0_14px_30px_rgba(15,23,42,0.16)] dark:bg-white dark:text-slate-950' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white')}>
              <Icon size={19} className={cn('shrink-0 transition group-hover:scale-110', active && 'text-emerald-400 dark:text-emerald-600')} />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </button>
          )
        })}
      </nav>
      <div className="p-3">
        <div className={cn('rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4', sidebarCollapsed && 'px-2 text-center')}>
          <Sparkles className="text-emerald-500" size={20} />
          {!sidebarCollapsed && (
            <>
              <p className="mt-3 text-sm font-black text-slate-950 dark:text-white">Real data mode</p>
              <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">All metrics are calculated from saved admin data.</p>
            </>
          )}
        </div>
      </div>
    </aside>
  )

  return (
    <div className={cn('min-h-screen bg-[#F8FAFC] text-slate-950 dark:bg-[#020617] dark:text-white', darkMode && 'dark')}>
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">{sidebar}</div>
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div className="fixed inset-0 z-50 bg-slate-950/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileSidebarOpen(false)}>
            <motion.div initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="h-full" onClick={(event) => event.stopPropagation()}>
              {sidebar}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className={cn('transition-all duration-300', sidebarCollapsed ? 'lg:pl-[88px]' : 'lg:pl-[280px]')}>
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#F8FAFC]/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#020617]/80">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <button onClick={() => setMobileSidebarOpen(true)} className="rounded-xl border border-slate-200 p-2 lg:hidden dark:border-white/10"><Menu size={20} /></button>
            <button onClick={() => setCommandOpen(true)} className="hidden min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-left text-sm font-semibold text-slate-500 transition hover:border-emerald-500 md:flex dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
              <Search size={18} />
              Global search
              <kbd className="ml-auto rounded-lg border border-slate-200 px-2 py-0.5 text-xs dark:border-white/10">Ctrl K</kbd>
            </button>
            <button onClick={() => setCommandOpen(true)} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 md:hidden dark:border-white/10"><Search size={19} /></button>
            <button onClick={() => setDarkMode((value) => !value)} className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              title={`Current: ${language.toUpperCase()}`}
            >
              <Globe size={19} />
            </button>
            <span className="hidden text-xs font-bold text-slate-600 dark:text-slate-400 sm:inline-block">
              {language.toUpperCase()}
            </span>
            <div className="relative">
              <button onClick={() => setNotificationOpen((value) => !value)} className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <Bell size={19} />
                {activityItems.length > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500" />}
              </button>
              {notificationOpen && (
                <div className="absolute right-0 top-12 w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-white/10 dark:bg-[#111827]">
                  <p className="px-2 pb-2 text-xs font-black uppercase text-slate-400">Notifications</p>
                  {activityItems.length ? activityItems.map((item) => (
                    <button key={item.id} onClick={() => handleNav(item.source.toLowerCase() === 'employee' ? 'employees' : `${item.source.toLowerCase()}${item.source === 'Finance' ? '' : 's'}`)} className="w-full rounded-xl px-3 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5">{item.source}: {item.name}</button>
                  )) : <p className="px-3 py-4 text-sm text-slate-500">No notifications yet.</p>}
                </div>
              )}
            </div>
            <div className="group relative">
              <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 dark:border-white/10 dark:bg-white/5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-xs font-black text-white dark:bg-white dark:text-slate-950">{user?.name?.slice(0, 1) || 'A'}</span>
                <span className="hidden text-sm font-bold md:block">{user?.name || 'Admin'}</span>
                <ChevronDown size={16} className="text-slate-400" />
              </button>
              <div className="invisible absolute right-0 top-12 w-52 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100 dark:border-white/10 dark:bg-[#111827]">
                <button onClick={() => navigate('/')} className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-slate-50 dark:hover:bg-white/5">Storefront</button>
                <button onClick={() => navigate('/profile')} className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-slate-50 dark:hover:bg-white/5">Profile</button>
                <button onClick={() => { logout(); navigate('/') }} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"><LogOut size={16} /> Log out</button>
              </div>
            </div>
          </div>
        </header>

        <div className="space-y-6 p-4 sm:p-6">
          <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-black uppercase text-emerald-600"><Activity size={14} /> {currentTitle}</span>
              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">{activeNav === 'dashboard' ? `${t('admin_good_afternoon', language)}, ${user?.name || 'Admin'}` : currentTitle}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">{t('admin_dashboard_desc', language)}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => openCreate()} className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-black text-white shadow-[0_16px_30px_rgba(16,185,129,0.25)] transition hover:bg-emerald-600"><Plus size={18} /> Quick action</button>
              <button onClick={exportCurrent} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"><Download size={18} /> Export</button>
            </div>
          </section>

          {activeNav === 'dashboard' && (
            <>
              <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{kpis.map((item) => <KpiCard key={item.label} item={item} />)}</section>
              <section className="grid gap-5 xl:grid-cols-2">
                <SimpleChart title="Revenue Chart" subtitle="Paid finance records" values={finance.map((item) => Number(item.amount || 0))} />
                <SimpleChart title="Clients Growth Chart" subtitle="Saved client records" values={[0, clients.length]} color="#38BDF8" type="bar" />
                <SimpleChart title="Leads Conversion Chart" subtitle="Real lead-to-client ratio" values={[0, crm.conversion]} color="#F59E0B" />
                <SimpleChart title="Monthly Performance" subtitle="Completed projects and pending tasks" values={[projects.length, crm.completedProjects, tasks.length, crm.tasksPending]} color="#10B981" type="bar" />
              </section>
              <section className="grid gap-5 xl:grid-cols-[1fr_420px]">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#111827]">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div>
                      <h2 className="text-base font-black">Today's Overview</h2>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Live operational counters from saved records.</p>
                    </div>
                    <button onClick={() => handleNav('calendar')} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-600 dark:border-white/10 dark:text-slate-300">View calendar</button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {overviewItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <button key={item.label} onClick={() => handleNav(item.nav)} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-emerald-500 dark:border-white/10 dark:bg-white/[0.03]">
                          <span className={cn('flex h-10 w-10 items-center justify-center rounded-xl', item.tone)}><Icon size={19} /></span>
                          <strong className="mt-4 block text-2xl font-black">{item.value}</strong>
                          <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{item.label}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#111827]">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-black">Recent Activities</h2>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Records recently added in admin.</p>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-black text-emerald-600">{activityItems.length}</span>
                  </div>
                  {activityItems.length ? (
                    <div className="space-y-3">
                      {activityItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3 dark:border-white/10">
                          <span className={cn('flex h-10 w-10 items-center justify-center rounded-xl text-xs font-black text-white', item.color)}>{item.name.slice(0, 2).toUpperCase()}</span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold">{item.source}: {item.name}</p>
                            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{item.status}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : <EmptyState icon={Activity} title="No activity yet" text="Create CRM records from sidebar sections and activity will appear here." />}
                </div>
              </section>
            </>
          )}

          {activeNav === 'analytics' && (
            <section className="grid gap-5 xl:grid-cols-2">
              <SimpleChart title="Revenue Chart" subtitle="Paid finance records" values={finance.map((item) => Number(item.amount || 0))} />
              <SimpleChart title="Clients Growth Chart" subtitle="Saved client records" values={[0, clients.length]} color="#38BDF8" type="bar" />
              <SimpleChart title="Leads Conversion Chart" subtitle="Real lead-to-client ratio" values={[0, crm.conversion]} color="#F59E0B" />
              <SimpleChart title="Inventory Value" subtitle="Calculated from product price and stock" values={[0, crm.inventoryValue]} color="#10B981" />
            </section>
          )}

          {activeNav === 'settings' && (
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#111827]">
              <h2 className="text-base font-black">Settings</h2>
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={() => setDarkMode((value) => !value)} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold dark:border-white/10">{darkMode ? 'Switch to light mode' : 'Switch to dark mode'}</button>
                <button onClick={() => navigate('/')} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold dark:border-white/10">Open storefront</button>
                <button onClick={() => { logout(); navigate('/') }} className="rounded-xl bg-rose-500 px-4 py-3 text-sm font-black text-white">Log out</button>
              </div>
            </section>
          )}

          {activeNav === 'products' && (
            <section className="space-y-4">
              <AnimatePresence>{showForm && <ProductForm formData={productForm} setFormData={setProductForm} editingProduct={editingProduct} onSubmit={saveProduct} onCancel={resetProductForm} />}</AnimatePresence>
              <div className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#111827]">
                <div className="border-b border-slate-200 p-5 dark:border-white/10">
                  <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
                    <div>
                      <h2 className="text-base font-black">Products</h2>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Product catalog management moved here from profile admin panel.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                        <input value={searchTerm} onChange={(event) => { setSearchTerm(event.target.value); setPage(1) }} className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm font-semibold outline-none focus:border-emerald-500 sm:w-64 dark:border-white/10 dark:bg-white/5" placeholder="Search products..." />
                      </div>
                      <select value={categoryFilter} onChange={(event) => { setCategoryFilter(event.target.value); setPage(1) }} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold outline-none dark:border-white/10 dark:bg-[#172033]">
                        <option value="All">All categories</option>
                        <option value="Classic">Classic</option>
                        <option value="Comfort">Comfort</option>
                        <option value="Grand">Grand</option>
                      </select>
                      <button onClick={() => setSortKey(sortKey === 'name' ? 'price' : sortKey === 'price' ? 'stock' : 'name')} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold dark:border-white/10"><ChevronsUpDown size={16} /> Sort: {sortKey}</button>
                      <button onClick={() => setCategoryFilter('All')} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold dark:border-white/10"><Filter size={16} /> Reset</button>
                      <button onClick={() => setShowPrice(!showPrice)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold dark:border-white/10">{showPrice ? 'Hide prices' : 'Show prices'}</button>
                    </div>
                  </div>
                  {selectedRows.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-white dark:bg-white dark:text-slate-950">
                      <span className="text-sm font-bold">{selectedRows.length} selected</span>
                      <button onClick={deleteSelected} className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold dark:bg-slate-950/10">Delete selected</button>
                    </div>
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[960px] text-left">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-black uppercase text-slate-400 dark:border-white/10">
                        <th className="px-5 py-4"><input type="checkbox" checked={allVisibleSelected} onChange={toggleVisibleProducts} /></th>
                        <th className="px-5 py-4">Product</th>
                        <th className="px-5 py-4">Category</th>
                        <th className="px-5 py-4">Price</th>
                        <th className="px-5 py-4">Stock</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleProducts.map((product) => (
                        <tr key={product.id} className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/[0.03]">
                          <td className="px-5 py-4"><input type="checkbox" checked={selectedRows.includes(product.id)} onChange={() => setSelectedRows((rows) => rows.includes(product.id) ? rows.filter((id) => id !== product.id) : [...rows, product.id])} /></td>
                          <td className="px-5 py-4"><div className="flex items-center gap-3"><img src={product.image} alt={product.name} className="h-12 w-12 rounded-xl object-cover" /><div><p className="font-black">{product.name}</p><p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{product.dims}</p></div></div></td>
                          <td className="px-5 py-4 text-sm font-bold">{product.category}</td>
                          <td className="px-5 py-4 text-sm font-bold">{showPrice ? formatPrice(product.price) : '—'}</td>
                          <td className="px-5 py-4"><span className={cn('rounded-full px-3 py-1 text-xs font-black', product.stock <= 10 ? 'bg-amber-500/10 text-amber-600' : 'bg-emerald-500/10 text-emerald-600')}>{product.stock} units</span></td>
                          <td className="px-5 py-4"><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black uppercase text-slate-600 dark:bg-white/10 dark:text-slate-300">{product.badge || 'live'}</span></td>
                          <td className="px-5 py-4"><div className="flex justify-end gap-2"><button onClick={() => editProduct(product)} className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-white/10"><Edit3 size={16} /></button><button onClick={() => setDeleteTarget({ section: 'products', id: product.id })} className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-rose-500 hover:text-rose-600 dark:border-white/10"><Trash2 size={16} /></button><button onClick={() => setToast(product.summary || product.name)} className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-slate-400 dark:border-white/10"><MoreHorizontal size={16} /></button></div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex flex-col justify-between gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center dark:border-white/10">
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Showing {visibleProducts.length} of {filteredProducts.length} products</p>
                  <div className="flex items-center gap-2"><button disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold disabled:opacity-40 dark:border-white/10">Prev</button><span className="text-sm font-black">{page} / {totalPages}</span><button disabled={page === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold disabled:opacity-40 dark:border-white/10">Next</button></div>
                </div>
              </div>
            </section>
          )}

          {activeStore && activeMeta && (
            <section className="space-y-4">
              <AnimatePresence>{showForm && <GenericForm meta={activeMeta} data={entityForm} setData={setEntityForm} onSubmit={saveEntity} onCancel={() => setShowForm(false)} />}</AnimatePresence>
              <div className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-[#111827]">
                <div className="border-b border-slate-200 p-5 dark:border-white/10">
                  <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
                    <div><h2 className="text-base font-black">{activeMeta.title}</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Real records saved in localStorage.</p></div>
                    <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm font-semibold outline-none focus:border-emerald-500 sm:w-72 dark:border-white/10 dark:bg-white/5" placeholder={`Search ${activeMeta.title.toLowerCase()}...`} /></div>
                  </div>
                  {selectedRows.length > 0 && <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-white dark:bg-white dark:text-slate-950"><span className="text-sm font-bold">{selectedRows.length} selected</span><button onClick={deleteSelected} className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold dark:bg-slate-950/10">Delete selected</button></div>}
                </div>
                {filteredRows.length ? (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left">
                      <thead><tr className="border-b border-slate-200 text-xs font-black uppercase text-slate-400 dark:border-white/10"><th className="px-5 py-4"></th><th className="px-5 py-4">Name</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Due date</th><th className="px-5 py-4 text-right">Actions</th></tr></thead>
                      <tbody>{filteredRows.map((row) => <tr key={row.id} className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/[0.03]"><td className="px-5 py-4"><input type="checkbox" checked={selectedRows.includes(row.id)} onChange={() => setSelectedRows((rows) => rows.includes(row.id) ? rows.filter((id) => id !== row.id) : [...rows, row.id])} /></td><td className="px-5 py-4"><p className="font-black">{row.name}</p><p className="text-xs text-slate-500">{row.note}</p></td><td className="px-5 py-4"><span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-black uppercase text-emerald-600">{row.status}</span></td><td className="px-5 py-4 text-sm font-bold">${Number(row.amount || 0).toLocaleString('en-US')}</td><td className="px-5 py-4 text-sm font-bold">{row.dueDate || '-'}</td><td className="px-5 py-4 text-right"><button onClick={() => setDeleteTarget({ section: activeNav, id: row.id })} className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-rose-500 hover:text-rose-600 dark:border-white/10"><Trash2 size={16} /></button></td></tr>)}</tbody>
                    </table>
                  </div>
                ) : <div className="p-5"><EmptyState icon={activeMeta.icon} title={activeMeta.empty} text="Use Quick action to create a real record. Dashboard metrics update immediately." action={`Add ${activeMeta.singular}`} onAction={() => openCreate(activeNav)} /></div>}
              </div>
            </section>
          )}
        </div>
      </main>

      <AnimatePresence>
        {commandOpen && (
          <motion.div className="fixed inset-0 z-[100] bg-slate-950/50 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCommandOpen(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.97, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97, y: 16 }} className="mx-auto mt-20 max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl dark:bg-[#111827]" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4 dark:border-white/10"><Search className="text-slate-400" size={20} /><input value={globalSearch} onChange={(event) => setGlobalSearch(event.target.value)} autoFocus className="w-full bg-transparent text-sm font-semibold outline-none dark:text-white" placeholder="Search sections..." /><kbd className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-400 dark:border-white/10">Esc</kbd></div>
              <div className="p-3">{navItems.filter((item) => item.label.toLowerCase().includes(globalSearch.toLowerCase())).map((item) => { const Icon = item.icon; return <button key={item.id} onClick={() => runCommand(item.id)} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"><Icon size={17} className="text-emerald-500" />Open {item.label}</button> })}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deleteTarget && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeleteTarget(null)}>
            <motion.div initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 12 }} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#111827]" onClick={(event) => event.stopPropagation()}>
              <h3 className="text-xl font-black">Delete record</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">This action removes the saved local record.</p>
              <div className="mt-6 flex gap-3"><button onClick={deleteOne} className="rounded-xl bg-rose-500 px-4 py-3 text-sm font-black text-white">Delete</button><button onClick={() => setDeleteTarget(null)} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold dark:border-white/10">Cancel</button></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={cn('pointer-events-none fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white opacity-0 shadow-2xl transition dark:bg-white dark:text-slate-950', toast && 'opacity-100')}>{toast}</div>
    </div>
  )
}

export default AdminPage

import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  TransitionChild,
} from '@headlessui/react'
import {
  Bars3Icon,
  BellIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DocumentTextIcon,
  HomeIcon,
  RectangleStackIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon, MagnifyingGlassIcon } from '@heroicons/react/20/solid'

import { DashboardHomeContent } from '../components/dashboard/DashboardHomeContent'
import { ThemeToggle } from '../components/ThemeToggle'


function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'My resumes', href: '#', icon: DocumentTextIcon },
  { name: 'Templates', href: '#', icon: RectangleStackIcon },
  { name: 'Analytics', href: '#', icon: ChartBarIcon },
] as const

const quickTemplates = [
  { id: 1, name: 'Tech & IT', href: '#', initial: 'T', current: false },
  { id: 2, name: 'Business', href: '#', initial: 'B', current: false },
  { id: 3, name: 'Creative', href: '#', initial: 'C', current: false },
]

const userNavigation = [
  { name: 'Your profile', href: '#' },
  { name: 'Sign out', href: '/auth/login' },
]

const SIDEBAR_COLLAPSED_KEY = 'resume-builder-sidebar-collapsed'

function CrownIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 17l2-9 4 3 4-7 4 7 4-3 2 9H2z" />
      <path d="M4 17h16" />
    </svg>
  )
}

type SidebarBottomBarProps = {
  collapsed: boolean
  /** Desktop: show collapse control. Mobile drawer omits this. */
  showCollapse: boolean
  onToggleCollapse?: () => void
}

function SidebarBottomBar({ collapsed, showCollapse, onToggleCollapse }: SidebarBottomBarProps) {
  return (
    <div className="shrink-0 border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className={cn('px-3 pt-3', collapsed ? 'px-2' : '', !showCollapse && 'pb-3')}>
        {collapsed ? (
          <div className="flex justify-center pb-2">
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              title="Upgraded to Pro"
              aria-label="Upgraded to Pro"
            >
              <CrownIcon className="size-5" />
            </button>
          </div>
        ) : (
          <div className="rounded-xl border border-gray-200/90 bg-gray-50 p-2.5 shadow-sm ring-1 ring-gray-950/5 dark:border-gray-700 dark:bg-gray-800/70 dark:ring-white/5">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 active:bg-blue-800"
            >
              <CrownIcon className="size-5 shrink-0 text-white" />
              Upgraded to Pro
            </button>
          </div>
        )}
      </div>

      <div
        className={cn(
          'flex items-center border-gray-200 px-3 py-2.5 ',
          showCollapse && onToggleCollapse
            ? collapsed
              ? 'flex-col gap-2'
              : 'justify-between gap-3'
            : 'justify-center',
        )}
      >
        <ThemeToggle />
        {showCollapse && onToggleCollapse ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            className={cn(
              'flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100',
              collapsed ? 'w-full py-2.5' : 'shrink-0 px-2.5',
            )}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <ChevronRightIcon className="size-5 shrink-0" aria-hidden />
            ) : (
              <>
                <ChevronLeftIcon className="size-5 shrink-0" aria-hidden />
                {/* <span className="truncate">Collapse</span> */}
              </>
            )}
          </button>
        ) : null}
      </div>
    </div>
  )
}

function AppLogo({ className, iconClassName }: { className?: string; iconClassName?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
      className={cn(iconClassName ?? 'h-8 w-8', 'text-purple-600 dark:text-purple-400', className)}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M448 96c0-35.3-28.7-64-64-64L64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320zM93.8 320.2c-5.5 0-8.7-5.3-6-10.3l49.3-86.7c.1 0 .1-.1 0-.2l-31.4-54c-3-5.6 .2-10.1 6-10.1l46.6 0c5.2 0 9.5 2.9 12.9 8.7l31.9 55.3c-1.3 2.3-18 31.7-50.1 88.2-3.5 6.2-7.7 9.1-12.6 9.1l-46.6 0zm163.5-33.4l0 .2 65.5 119c2.8 5.1 .1 10.1-6 10.1l-46.6 0c-5.5 0-9.7-2.9-12.9-8.7l-66-120.3c1.8-3.2 22.9-40.4 63.3-111.6 11.7-20.7 25.1-44.3 40.1-70.8 3.3-5.8 7.4-8.7 12.5-8.7l46.9 0c5.7-.1 8.8 4.7 6 10L257.3 286.8z"
      />
    </svg>
  )
}

type SidebarBodyProps = {
  onNavigate?: () => void
  collapsed?: boolean
}

function SidebarBody({ onNavigate, collapsed = false }: SidebarBodyProps) {
  const linkRow = collapsed ? 'justify-center gap-0 px-0' : 'gap-x-3'

  return (
    <div
      className={cn(
        'relative flex grow flex-col gap-y-5 overflow-y-auto bg-white pb-4 dark:bg-gray-900',
        collapsed ? 'px-2 pt-3' : 'px-6 pt-4',
      )}
    >
      <div
        className={cn(
          'flex shrink-0 items-center',
          collapsed ? 'justify-center' : 'min-w-0 gap-3',
        )}
      >
        <NavLink
          to="/dashboard"
          end
          onClick={onNavigate}
          title={collapsed ? 'ResumeAI' : undefined}
          className={cn(
            'flex min-w-0 items-center rounded-xl outline-offset-2 transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-purple-600',
            collapsed ? 'justify-center' : 'gap-3',
          )}
        >
          <div
            className="flex shrink-0 items-center justify-center rounded-xl border border-gray-200/90 bg-white p-2 shadow-sm ring-1 ring-gray-950/5 dark:border-gray-600 dark:bg-gray-800/90 dark:ring-white/10"
            aria-hidden
          >
            <AppLogo iconClassName="h-7 w-7" />
          </div>
          {!collapsed ? (
            <span className="truncate text-lg font-semibold tracking-tight text-gray-900 dark:text-gray-50">
              ResumeAI
            </span>
          ) : null}
        </NavLink>
      </div>

      <nav className="relative flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className={cn(collapsed ? 'mx-2' : '-mx-2', 'space-y-1')}>
              {navigation.map((item) => {
                const isRouter = item.href.startsWith('/')
                if (isRouter) {
                  return (
                    <li key={item.name}>
                      <NavLink
                        to={item.href}
                        end={item.href === '/dashboard'}
                        onClick={onNavigate}
                        title={collapsed ? item.name : undefined}
                        className={({ isActive }) =>
                          cn(
                            isActive
                              ? 'bg-gray-50 text-purple-600 dark:bg-gray-800 dark:text-purple-400'
                              : 'text-gray-700 hover:bg-gray-50 hover:text-purple-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-purple-300',
                            'group flex rounded-md p-2 text-sm/6 font-semibold',
                            linkRow,
                          )
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <item.icon
                              aria-hidden
                              className={cn(
                                isActive
                                  ? 'text-purple-600 dark:text-purple-400'
                                  : 'text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-300',
                                'size-6 shrink-0',
                              )}
                            />
                            <span className={collapsed ? 'sr-only' : undefined}>{item.name}</span>
                          </>
                        )}
                      </NavLink>
                    </li>
                  )
                }
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      title={collapsed ? item.name : undefined}
                      onClick={(e) => {
                        onNavigate?.()
                        if (item.href === '#') e.preventDefault()
                      }}
                      className={cn(
                        'group flex rounded-md p-2 text-sm/6 font-semibold text-gray-700 hover:bg-gray-50 hover:text-purple-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-purple-300',
                        linkRow,
                      )}
                    >
                      <item.icon
                        aria-hidden
                        className="size-6 shrink-0 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-300"
                      />
                      <span className={collapsed ? 'sr-only' : undefined}>{item.name}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </li>
          <li className={cn(collapsed && 'hidden')}>
            <div className="text-xs/6 font-semibold text-gray-400">Quick templates</div>
            <ul role="list" className="-mx-2 mt-2 space-y-1">
              {quickTemplates.map((team) => (
                <li key={team.name}>
                  <a
                    href={team.href}
                    onClick={(e) => {
                      onNavigate?.()
                      e.preventDefault()
                    }}
                    className={cn(
                      team.current
                        ? 'bg-gray-50 text-purple-600 dark:bg-gray-800 dark:text-purple-400'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-purple-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-purple-300',
                      'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                    )}
                  >
                    <span
                      className={cn(
                        team.current
                          ? 'border-purple-600 text-purple-600 dark:border-purple-400 dark:text-purple-400'
                          : 'border-gray-200 text-gray-400 group-hover:border-purple-600 group-hover:text-purple-600 dark:border-gray-600 dark:group-hover:border-purple-400 dark:group-hover:text-purple-300',
                        'flex size-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium dark:bg-gray-800',
                      )}
                    >
                      {team.initial}
                    </span>
                    <span className="truncate">{team.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </li>
          <li className="mt-auto">
            <a
              href="#"
              title={collapsed ? 'Settings' : undefined}
              onClick={(e) => {
                onNavigate?.()
                e.preventDefault()
              }}
              className={cn( collapsed ? 'mx-2' : '-mx-2',
                'group flex rounded-md p-2 text-sm/6 font-semibold text-gray-700 hover:bg-gray-50 hover:text-purple-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-purple-300',
                linkRow,
              )}
            >
              <Cog6ToothIcon
                aria-hidden
                className="size-6 shrink-0 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-300"
              />
              <span className={collapsed ? 'sr-only' : undefined}>Settings</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1'
  })

  useEffect(() => {
    window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, sidebarCollapsed ? '1' : '0')
  }, [sidebarCollapsed])

  const toggleSidebarCollapsed = () => setSidebarCollapsed((c) => !c)

  return (
    <div className="min-h-full bg-gray-50 dark:bg-gray-950">
      <Dialog open={sidebarOpen} onClose={setSidebarOpen} className="relative z-50 lg:hidden">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900/80 transition-opacity duration-300 ease-linear data-closed:opacity-0"
        />

        <div className="fixed inset-0 flex">
          <DialogPanel
            transition
            className="relative mr-16 flex w-full max-w-xs flex-1 flex-col overflow-hidden transform transition duration-300 ease-in-out data-closed:-translate-x-full"
          >
            <TransitionChild>
              <div className="absolute top-0 left-full flex w-16 justify-center pt-5 duration-300 ease-in-out data-closed:opacity-0">
                <button type="button" onClick={() => setSidebarOpen(false)} className="-m-2.5 p-2.5">
                  <span className="sr-only">Close sidebar</span>
                  <XMarkIcon aria-hidden className="size-6 text-white" />
                </button>
              </div>
            </TransitionChild>

            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
              <SidebarBody onNavigate={() => setSidebarOpen(false)} collapsed={false} />
            </div>
            <SidebarBottomBar collapsed={false} showCollapse={false} />
          </DialogPanel>
        </div>
      </Dialog>

      <div
        className={cn(
          'hidden transition-[width] duration-200 ease-in-out lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:flex-col lg:bg-gray-900 dark:lg:bg-gray-950',
          sidebarCollapsed ? 'lg:w-18' : 'lg:w-72',
        )}
      >
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <SidebarBody collapsed={sidebarCollapsed} />
        </div>
        <SidebarBottomBar
          collapsed={sidebarCollapsed}
          showCollapse
          onToggleCollapse={toggleSidebarCollapsed}
        />
      </div>

      <div
        className={cn(
          'transition-[padding] duration-200 ease-in-out',
          sidebarCollapsed ? 'lg:pl-18' : 'lg:pl-72',
        )}
      >
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-3 border-b border-gray-200 bg-white px-4 shadow-xs sm:gap-x-4 sm:px-6 lg:gap-x-4 lg:px-8 dark:border-gray-800 dark:bg-gray-900">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="-m-2.5 shrink-0 p-2.5 text-gray-700 hover:text-gray-900 lg:hidden dark:text-gray-200 dark:hover:text-white"
          >
            <span className="sr-only">Open sidebar</span>
            <Bars3Icon aria-hidden className="size-6" />
          </button>

          <div aria-hidden className="h-6 w-px shrink-0 bg-gray-200 lg:hidden dark:bg-gray-700" />

          <div className="flex min-w-0 flex-1 items-center justify-between gap-4 self-stretch sm:gap-6 lg:gap-8">
            <form
              action="#"
              method="GET"
              className="group relative flex min-w-0 max-w-lg flex-1 items-center"
            >
              <label htmlFor="dashboard-search" className="sr-only">
                Search
              </label>
              <div
                className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5"
                aria-hidden
              >
                <MagnifyingGlassIcon className="size-5 shrink-0 text-gray-400 transition group-focus-within:text-purple-600 dark:text-slate-400 dark:group-focus-within:text-purple-300" />
              </div>
              <input
                id="dashboard-search"
                name="search"
                type="search"
                placeholder="Search resumes, templates..."
                className="block w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-4 pl-11 text-sm text-gray-900 shadow-sm outline-none ring-1 ring-black/5 transition placeholder:text-gray-400 hover:border-gray-300 hover:bg-gray-50 focus:border-purple-500 focus:bg-white focus:shadow-md focus:shadow-purple-500/10 focus:ring-2 focus:ring-purple-500/20 dark:border-slate-500/50 dark:bg-slate-950/80 dark:text-slate-100 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_8px_24px_-8px_rgba(0,0,0,0.55)] dark:ring-1 dark:ring-white/12 dark:placeholder:text-slate-500 dark:hover:border-slate-400/55 dark:hover:bg-slate-900/90 dark:focus:border-purple-400/90 dark:focus:bg-slate-950 dark:focus:shadow-[inset_0_0_0_1px_rgba(192,132,252,0.35),0_0_28px_-6px_rgba(168,85,247,0.45)] dark:focus:ring-2 dark:focus:ring-purple-400/35"
              />
            </form>
            <div className="flex shrink-0 items-center gap-x-4  pl-4 sm:gap-x-5 sm:pl-5 lg:gap-x-6 lg:pl-8 dark:border-gray-700">
              <button
                type="button"
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-200"
              >
                <span className="sr-only">View notifications</span>
                <BellIcon aria-hidden className="size-6" />
              </button>

              <div
                aria-hidden
                className="hidden h-8 w-px shrink-0 bg-gray-200 lg:block dark:bg-gray-600"
              />

              <div className="relative">
                <Menu>
                  <MenuButton className="relative flex items-center gap-3 rounded-lg py-1.5 pr-2 pl-1 outline-offset-2 focus-visible:outline-2 focus-visible:outline-purple-600">
                    <span className="absolute -inset-1.5" />
                    <span className="sr-only">Open user menu</span>
                    <img
                      alt=""
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      className="size-8 shrink-0 rounded-full bg-gray-50 outline -outline-offset-1 outline-black/5 dark:bg-gray-800 dark:outline-white/10"
                    />
                    <span className="hidden items-center gap-2 lg:flex">
                      <span aria-hidden className="text-sm/6 font-semibold text-gray-900 dark:text-gray-100">
                        Tom Cook
                      </span>
                      <ChevronDownIcon aria-hidden className="size-5 shrink-0 text-gray-400" />
                    </span>
                  </MenuButton>
                  <MenuItems
                    transition
                    anchor="bottom end"
                    className="z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg outline outline-1 outline-gray-900/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in dark:bg-gray-800 dark:outline-white/10"
                  >
                    {userNavigation.map((item) => (
                      <MenuItem key={item.name}>
                        {item.name === 'Sign out' ? (
                          <NavLink
                            to={item.href}
                            className="block px-3 py-1 text-sm/6 text-gray-900 data-focus:bg-gray-50 data-focus:outline-none dark:text-gray-100 dark:data-focus:bg-gray-700"
                          >
                            {item.name}
                          </NavLink>
                        ) : (
                          <a
                            href={item.href}
                            className="block px-3 py-1 text-sm/6 text-gray-900 data-focus:bg-gray-50 data-focus:outline-none dark:text-gray-100 dark:data-focus:bg-gray-700"
                          >
                            {item.name}
                          </a>
                        )}
                      </MenuItem>
                    ))}
                  </MenuItems>
                </Menu>
              </div>
            </div>
          </div>
        </div>

        <main className="py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <DashboardHomeContent />
          </div>
        </main>
      </div>
    </div>
  )
}

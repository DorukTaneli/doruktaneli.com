import { type Metadata } from 'next'

import { Card } from '@/components/Card'
import { LogoTile } from '@/components/LogoTile'
import { SimpleLayout } from '@/components/SimpleLayout'
import avatarImage from '@/images/avatar.jpg'
import lidlyLogo from '@/images/logos/lidly.png'
import vezLogo from '@/images/logos/vez.svg'
import windPatternsLogo from '@/images/logos/windpatterns.png'
import { createPageMetadata } from '@/lib/metadata'

function Collaborator({ name, profile }: { name: string; profile: string }) {
  return (
    <a
      href={`https://www.linkedin.com/in/${profile}/`}
      target="_blank"
      rel="noopener noreferrer"
      className="pointer-events-auto underline decoration-zinc-400/60 underline-offset-2 hover:text-teal-500"
    >
      {name}
      <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
    </a>
  )
}

const projects = [
  {
    name: 'WindPatterns',
    description:
      'After years of competing for the Turkish national sailing team, I returned as an engineer to help them gain a competitive edge through software, data, and AI.',
    link: {
      href: 'https://www.linkedin.com/company/windpatterns/',
      label: 'LinkedIn',
    },
    logo: windPatternsLogo,
    logoClassName: 'scale-125',
  },
  {
    name: 'lidly',
    description:
      'Turn your MacBook into an energy efficient remote coding server.',
    link: { href: 'https://github.com/DorukTaneli/lidly', label: 'GitHub' },
    logo: lidlyLogo,
    logoVariant: 'fullBleed' as const,
    // Fill the tile despite the transparent margins in the macOS icon.
    logoClassName: 'scale-125 bg-[#151515]',
  },
  {
    name: 'Vez',
    description: (
      <>
        <Collaborator name="Kutay" profile="kutaysenses" />,{' '}
        <Collaborator name="Barış" profile="barisozakar" /> and I set out to
        build an AI assistant for the University of Amsterdam. Our first shot at
        a startup.
      </>
    ),
    link: { href: 'https://www.vez.app/', label: 'vez.app' },
    logo: vezLogo,
    logoVariant: 'themed' as const,
    logoClassName: 'translate-x-[1.5px] -translate-y-[1.5px]',
  },
  {
    name: 'Sailing Autopilot',
    description:
      "For my master's thesis at Imperial College London, I taught an AI agent to sail using reinforcement learning.",
    link: {
      href: 'https://github.com/DorukTaneli/gym-sailing',
      label: 'GitHub',
    },
    icon: '⛵',
  },
  {
    name: 'Dating Game',
    description:
      'An online version of a party game I play with friends. 100% artisanally hand coded.',
    link: {
      href: 'https://github.com/DorukTaneli/dating-game',
      label: 'GitHub',
    },
    icon: '💘',
  },
  {
    name: 'doruktaneli.com',
    description: 'This website itself :)',
    link: {
      href: 'https://github.com/DorukTaneli/doruktaneli.com',
      label: 'GitHub',
    },
    logo: avatarImage,
    logoVariant: 'themed' as const,
    logoClassName: 'rounded-full object-cover',
  },
]

function LinkIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

export const metadata: Metadata = createPageMetadata({
  path: '/projects',
  title: 'Projects',
  description:
    'Software and AI projects I’ve built: WindPatterns, lidly (MacBook remote coding server), and an AI sailing autopilot.',
})

export default function Projects() {
  return (
    <SimpleLayout title="Projects">
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <Card as="li" key={project.name}>
            {project.icon !== undefined ? (
              <LogoTile icon={project.icon} />
            ) : (
              <LogoTile
                logo={project.logo}
                variant={project.logoVariant}
                className={project.logoClassName}
              />
            )}
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </Card.Link>
            </h2>
            {/* Keep profile links above the card link while letting clicks on the text pass through. */}
            <div className="pointer-events-none relative z-30">
              <Card.Description>{project.description}</Card.Description>
            </div>
            <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon className="h-6 w-6 flex-none" />
              <span className="ml-2">{project.link.label}</span>
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}

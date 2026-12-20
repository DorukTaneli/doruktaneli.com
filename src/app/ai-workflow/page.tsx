import type { Metadata } from 'next'
import Image from 'next/image'

import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'
import { createPageMetadata } from '@/lib/metadata'
import modelCycle from './model-cycle.png'
import modelCycleDark from './model-cycle-dark.png'

const diagramAlt =
  'ChatGPT, Claude and Gemini take turns announcing “the world’s most powerful model.”'
// The desktop column takes 2/5 of the 1024px container after the 40px gap.
const diagramSizes =
  '(min-width: 1024px) 394px, (min-width: 480px) 448px, 100vw'

export const metadata: Metadata = createPageMetadata({
  path: '/ai-workflow',
  title: 'AI Workflow',
  description:
    'How I use ChatGPT, Claude, and Gemini in T3 Code to review each other’s code, plus custom skills and lidly.',
})

export default function AIWorkflow() {
  return (
    <SimpleLayout title="How I code with AI">
      <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-8 text-sm text-zinc-600 dark:text-zinc-400 [&_a]:font-medium [&_a]:underline [&_a]:decoration-zinc-400/50 [&_a]:underline-offset-4 [&_a:hover]:text-teal-500">
          <Section title="AI subscriptions" compact>
            <dl className="space-y-1">
              {['ChatGPT', 'Claude', 'Gemini'].map((name) => (
                <div
                  key={name}
                  className="flex items-baseline justify-between gap-4"
                >
                  <dt className="font-medium">{name}</dt>
                  <dd>$20/month</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3">
              The best coding model changes every week, and each AI subscription
              has its strengths.
            </p>
            <p className="mt-2">
              I pay for and use all three at the same time :)
            </p>
          </Section>

          <Section title="Setup" compact>
            <p>
              I use <a href="https://t3.codes/">T3 Code</a> to run all three in
              one place.
            </p>
            <p className="mt-2">
              I often ask them for independent opinions or have them review each
              other’s code.
            </p>
            <p className="mt-2">
              Check out the{' '}
              <a href="https://github.com/DorukTaneli/skills">
                skills I use for this on GitHub
              </a>
              .
            </p>
          </Section>

          <Section title="Remote coding" compact>
            <p>
              My desktop uses 70&nbsp;W at idle, while my MacBook uses 4&nbsp;W.
            </p>
            <p className="mt-2">
              I built <a href="https://github.com/DorukTaneli/lidly">lidly</a>{' '}
              for remote coding via Wake-on-WLAN.
            </p>
          </Section>
        </div>

        <div className="mx-auto w-full max-w-md">
          <Image
            src={modelCycle}
            alt={diagramAlt}
            sizes={diagramSizes}
            className="dark:hidden"
          />
          <Image
            src={modelCycleDark}
            alt={diagramAlt}
            sizes={diagramSizes}
            className="hidden dark:block"
          />
        </div>
      </div>
    </SimpleLayout>
  )
}

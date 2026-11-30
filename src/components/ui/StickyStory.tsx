import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn'
import { DeviceFrame } from './DeviceFrame'
import { Photo } from './Photo'

export type StoryStep = {
  index: string
  title: string
  body: string
  image: string
  /** Real app screenshot slot shown in the sticky device frame. */
  shot?: string
  /** Fake URL shown in the device frame chrome. */
  url?: string
}

/** Sticky-scroll story: steps scroll on the left while a device frame on the
 *  right crossfades between the real app screens for each stage. */
export function StickyStory({ steps }: { steps: StoryStep[] }) {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const items = listRef.current?.querySelectorAll('[data-step]')
    if (!items?.length) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.step))
        }),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const step = steps[active]

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      {/* scrolling steps with a progress rail */}
      <ol ref={listRef} className="relative space-y-16 lg:space-y-40 lg:py-24">
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-1 hidden h-full w-px bg-border lg:block"
        />
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-1 hidden w-px bg-accent transition-[height] duration-slow ease-standard lg:block"
          style={{ height: `${((active + 1) / steps.length) * 100}%` }}
        />
        {steps.map((s, i) => (
          <li key={s.index} data-step={i} className="relative max-w-md lg:pl-10">
            <span
              aria-hidden="true"
              className={cn(
                'absolute -left-px top-1.5 hidden h-[15px] w-[15px] rounded-full border-2 bg-bg transition-colors duration-base lg:block',
                i <= active ? 'border-accent' : 'border-border',
              )}
            />
            <p
              className={cn(
                'font-mono text-sm transition-colors duration-base',
                i === active ? 'font-semibold text-accent' : 'text-subtle',
              )}
            >
              {s.index}
            </p>
            <h3 className="h3 mt-2">{s.title}</h3>
            <p className="measure mt-3 leading-relaxed text-muted">{s.body}</p>
            {s.shot ? (
              <DeviceFrame kind="phone" className="mt-6 lg:hidden">
                <Photo slot={s.shot} className="h-56 object-cover object-top" />
              </DeviceFrame>
            ) : null}
          </li>
        ))}
      </ol>

      {/* sticky visual: the real app, stepping through the flow */}
      <div className="relative hidden lg:block">
        <div className="sticky top-28">
          <DeviceFrame url={step?.url ?? 'app.gitshop.co'}>
            <div className="relative aspect-[8/5] overflow-hidden">
              {steps.map((s, i) => (
                <Photo
                  key={s.index}
                  slot={s.shot ?? s.image}
                  decorative={i !== active}
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-slower ease-standard',
                    i === active ? 'opacity-100' : 'opacity-0',
                  )}
                />
              ))}
            </div>
          </DeviceFrame>
          <div className="mt-5 flex items-center gap-2">
            {steps.map((s, i) => (
              <span
                key={s.index}
                aria-hidden="true"
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors duration-base',
                  i <= active ? 'bg-accent' : 'bg-border',
                )}
              />
            ))}
          </div>
          <p className="caption mt-3 font-mono text-subtle">
            {step?.index} — {step?.title}
          </p>
        </div>
      </div>
    </div>
  )
}

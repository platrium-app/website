import { site } from "@/app/site"
import { ButtonLink } from "@/components/ui/button"
import { Logo } from "@/components/ui/logo"

export function Star({ className = "" }: { className?: string }) {
  return (
    <ButtonLink look="secondary" href={site.github} className={`gap-2.5 ${className}`}>
      <Logo name="GitHub" />
      Star on GitHub
    </ButtonLink>
  )
}

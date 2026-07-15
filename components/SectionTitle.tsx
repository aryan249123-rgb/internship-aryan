import { cn } from "@/lib/utils"

interface SectionTitleProps {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
  className?: string
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="text-sm font-medium text-[#F97316] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#2B2B2B] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg text-[#5B5B5B] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}

import * as React from "react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  children: React.ReactNode;
  containerClassName?: string;
  hasContainer?: boolean;
}

export function SectionWrapper({
  id,
  children,
  className,
  containerClassName,
  hasContainer = true,
  ...props
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("relative py-16 md:py-20 lg:py-[100px]", className)} {...props}>
      {hasContainer ? (
        <Container className={containerClassName}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
}

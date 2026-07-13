"use client";

import { SERVICES_FAQ } from "@/constants/services-page";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FadeUp, Section } from "@/components/shared/section";

export function ServicesFaq() {
  return (
    <Section
      eyebrow="FAQ"
      title={
        <>
          Your questions. <span className="text-gradient">Our answers.</span>
        </>
      }
    >
      <FadeUp>
        <div className="surface-card mx-auto max-w-3xl rounded-3xl px-6 sm:px-10">
          <Accordion type="single" collapsible className="w-full">
            {SERVICES_FAQ.map((item, i) => (
              <AccordionItem key={item.question} value={`faq-${i}`} className="border-white/10">
                <AccordionTrigger className="text-left text-base font-medium text-foreground hover:text-neon hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-foreground/65">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </FadeUp>
    </Section>
  );
}

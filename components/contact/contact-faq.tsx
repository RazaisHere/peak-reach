"use client";

import { CONTACT_FAQ } from "@/constants/contact";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FadeUp, Section } from "@/components/shared/section";

export function ContactFaq() {
  return (
    <Section
      eyebrow="FAQ"
      title={
        <>
          Common questions. <span className="text-gradient">Straight answers.</span>
        </>
      }
    >
      <FadeUp>
        <div className="surface-card mx-auto max-w-3xl rounded-3xl px-6 sm:px-10">
          <Accordion type="single" collapsible className="w-full">
            {CONTACT_FAQ.map((item, i) => (
              <AccordionItem key={item.question} value={`item-${i}`} className="border-white/10">
                <AccordionTrigger className="text-left text-base font-medium text-foreground hover:text-neon hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/65 leading-relaxed">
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

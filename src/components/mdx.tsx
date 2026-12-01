import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Card as BaseCard, type CardProps } from 'fumadocs-ui/components/card';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { File, Files, Folder } from 'fumadocs-ui/components/files';
import { icons } from 'lucide-react';
import type { MDXComponents } from 'mdx/types';
import { createElement, type ReactNode } from 'react';

/** `<Card icon="Rocket" />`: accepts a Lucide export name so MDX needs no imports. */
function Card({ icon, ...props }: Omit<CardProps, 'icon'> & { icon?: ReactNode | string }) {
  const resolved =
    typeof icon === 'string' && icon in icons
      ? createElement(icons[icon as keyof typeof icons])
      : (icon as ReactNode);
  return <BaseCard icon={resolved} {...props} />;
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Card,
    Steps,
    Step,
    Tabs,
    Tab,
    Accordions,
    Accordion,
    Files,
    Folder,
    File,
    ...components,
  };
}

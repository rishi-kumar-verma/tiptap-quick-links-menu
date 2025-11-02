import { Extension } from '@tiptap/core';

export interface QuickLink {
  label: string;
  url: string;
}

export interface QuickLinksMenuOptions {
  links: QuickLink[];
}

export const QuickLinksMenu = Extension.create<QuickLinksMenuOptions>({
  name: 'quickLinksMenu',

  addOptions() {
    return {
      links: [],
    };
  },

  addCommands() {
    return {
      insertQuickLink:
        (label: string, url: string) =>
        ({ chain }: any) => {
          return chain()
            .focus()
            .extendMarkRange('link')
            .setLink({ href: url })
            .insertContent(label)
            .run();
        },
    } as any;
  },
});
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
        ({ chain, state }: any) => {
          const { empty, $from } = state.selection;
          const linkOf = (node: any) => node?.marks.find((mark: any) => mark.type.name === 'link');
          const before = linkOf($from.nodeBefore);
          const after = linkOf($from.nodeAfter);
          // Replace a link only when the cursor is inside it. Next to a link, add a new one.
          const replace = !empty || (before && after && before.eq(after));

          const commands = chain().focus();
          return (replace ? commands.extendMarkRange('link') : commands)
            .setLink({ href: url })
            .insertContent(label)
            .run();
        },
    } as any;
  },
});
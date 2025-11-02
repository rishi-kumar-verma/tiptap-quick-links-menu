import { Extension } from '@tiptap/core';
export const QuickLinksMenu = Extension.create({
    name: 'quickLinksMenu',
    addOptions() {
        return {
            links: [],
        };
    },
    addCommands() {
        return {
            insertQuickLink: (label, url) => ({ chain }) => {
                return chain()
                    .focus()
                    .extendMarkRange('link')
                    .setLink({ href: url })
                    .insertContent(label)
                    .run();
            },
        };
    },
});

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
            insertQuickLink: (label, url) => ({ chain, state }) => {
                const { empty, $from } = state.selection;
                const linkOf = (node) => node === null || node === void 0 ? void 0 : node.marks.find((mark) => mark.type.name === 'link');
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
        };
    },
});

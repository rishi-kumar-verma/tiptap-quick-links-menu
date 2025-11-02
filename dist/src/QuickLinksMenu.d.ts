import { Extension } from '@tiptap/core';
export interface QuickLink {
    label: string;
    url: string;
}
export interface QuickLinksMenuOptions {
    links: QuickLink[];
}
export declare const QuickLinksMenu: Extension<QuickLinksMenuOptions, any>;

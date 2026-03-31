/**
 * This file was generated from ScrollContainer.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";

export type ScrollDirectionEnum = "vertical" | "horizontal" | "both";

export type VerticalScrollbarEnum = "none" | "thin" | "medium" | "thick";

export type HorizontalScrollbarEnum = "none" | "thin" | "medium" | "thick";

export interface ScrollContainerContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    height: string;
    scrollDirection: ScrollDirectionEnum;
    width: string;
    verticalScrollbar: VerticalScrollbarEnum;
    horizontalScrollbar: HorizontalScrollbarEnum;
    autoHeight: boolean;
    stickyHeader: boolean;
    content: ReactNode;
}

export interface ScrollContainerPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    height: string;
    scrollDirection: ScrollDirectionEnum;
    width: string;
    verticalScrollbar: VerticalScrollbarEnum;
    horizontalScrollbar: HorizontalScrollbarEnum;
    autoHeight: boolean;
    stickyHeader: boolean;
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
}

import { ReactElement } from "react";
import "./ui/ScrollContainer.css";

export function ScrollContainer(props: any): ReactElement {
    const {
        height,
        width,
        scrollDirection,
        verticalScrollbar,
        horizontalScrollbar,
        content
    } = props;

    return (
        <div
            className={`scroll-container ${scrollDirection} v-${verticalScrollbar} h-${horizontalScrollbar}`}
            style={{
                height: height || "300px",
                width: width || "100%"
            }}
        >
            <div className="scroll-content">
                {content}
            </div>
        </div>
    );
}
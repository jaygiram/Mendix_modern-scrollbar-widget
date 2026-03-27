import { ReactElement } from "react";
import "./ui/ScrollContainer.css";

export function ScrollContainer(props: any): ReactElement {
    const { height, width, scrollDirection, scrollbarSize, content } = props;

    return (
        <div
            className={`scroll-container ${scrollDirection} scrollbar-${scrollbarSize}`}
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
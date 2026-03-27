import { ReactElement, createElement } from "react";
export const getProperties = () => ({});
export function preview(): ReactElement {
    return createElement(
        "div",
        {
            style: {
                border: "1px dashed #999",
                padding: "16px",
                minHeight: "150px",
                width: "100%",
                boxSizing: "border-box"
            }
        },
        "Scroll Container (Drop content here)"
    );
}
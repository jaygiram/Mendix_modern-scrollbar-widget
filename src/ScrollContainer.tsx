import { ReactElement, useEffect, useRef } from "react";
import "./ui/ScrollContainer.css";

export function ScrollContainer(props: any): ReactElement {
    const {
        height,
        width,
        scrollDirection,
        content,
        verticalThickness = "medium",
        horizontalThickness = "medium"
    } = props;

    const wrapperRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const vThumbRef = useRef<HTMLDivElement>(null);
    const hThumbRef = useRef<HTMLDivElement>(null);

    // 🔥 AUTO HEIGHT (BULLETPROOF)
    useEffect(() => {
        if (height) return; // respect manual height

        let frame: number;
        let lastHeight = -1;

        const updateHeight = () => {
            if (!wrapperRef.current) return;

            cancelAnimationFrame(frame);

            frame = requestAnimationFrame(() => {
                if (!wrapperRef.current) return;

                const rect = wrapperRef.current.getBoundingClientRect();
                const viewportHeight = document.documentElement.clientHeight;

                const bottomGap = 8;

                const available = Math.floor(viewportHeight - rect.top - bottomGap);

                // ✅ prevent invalid values
                if (available <= 0) return;

                // ✅ prevent unnecessary DOM writes (VERY IMPORTANT)
                if (available === lastHeight) return;

                lastHeight = available;

                wrapperRef.current.style.height = `${available}px`;

                if (containerRef.current) {
                    containerRef.current.style.height = `${available}px`;
                }
            });
        };

        // initial run
        updateHeight();

        // resize listener
        window.addEventListener("resize", updateHeight);

        // 🔥 SAFE ResizeObserver (no infinite loop)
        const observer = new ResizeObserver(() => {
            updateHeight();
        });

        if (wrapperRef.current?.parentElement) {
            observer.observe(wrapperRef.current.parentElement);
        }

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", updateHeight);
            observer.disconnect();
        };
    }, [height]);

    // 🔒 YOUR ORIGINAL SCROLL ENGINE (UNTOUCHED)
    useEffect(() => {
        const contentEl = contentRef.current;
        if (!contentEl) return;

        let dragMode: "vertical" | "horizontal" | null = null;
        let startY = 0;
        let startX = 0;
        let startScrollTop = 0;
        let startScrollLeft = 0;

        const updateThumb = () => {
            const {
                scrollTop,
                scrollHeight,
                clientHeight,
                scrollLeft,
                scrollWidth,
                clientWidth
            } = contentEl;

            // VERTICAL
            if (vThumbRef.current && scrollHeight > clientHeight) {
                const ratio = clientHeight / scrollHeight;
                const thumbHeight = Math.max(clientHeight * ratio, 20);

                const maxScrollTop = scrollHeight - clientHeight;
                const maxThumbTop = clientHeight - thumbHeight;

                const top =
                    maxScrollTop > 0
                        ? (scrollTop / maxScrollTop) * maxThumbTop
                        : 0;

                vThumbRef.current.style.height = `${thumbHeight}px`;
                vThumbRef.current.style.transform = `translateY(${top}px)`;
                vThumbRef.current.style.display = "block";
            } else if (vThumbRef.current) {
                vThumbRef.current.style.display = "none";
            }

            // HORIZONTAL
            if (hThumbRef.current && scrollWidth > clientWidth) {
                const ratio = clientWidth / scrollWidth;
                const thumbWidth = Math.max(clientWidth * ratio, 20);

                const maxScrollLeft = scrollWidth - clientWidth;
                const maxThumbLeft = clientWidth - thumbWidth;

                const left =
                    maxScrollLeft > 0
                        ? (scrollLeft / maxScrollLeft) * maxThumbLeft
                        : 0;

                hThumbRef.current.style.width = `${thumbWidth}px`;
                hThumbRef.current.style.transform = `translateX(${left}px)`;
                hThumbRef.current.style.display = "block";
            } else if (hThumbRef.current) {
                hThumbRef.current.style.display = "none";
            }
        };

        const handleScroll = () => requestAnimationFrame(updateThumb);

        const onMouseMove = (e: MouseEvent) => {
            if (dragMode === "vertical") {
                const delta = e.clientY - startY;
                const ratio = contentEl.scrollHeight / contentEl.clientHeight;
                contentEl.scrollTop = startScrollTop + delta * ratio;
            }

            if (dragMode === "horizontal") {
                const delta = e.clientX - startX;
                const ratio = contentEl.scrollWidth / contentEl.clientWidth;
                contentEl.scrollLeft = startScrollLeft + delta * ratio;
            }
        };

        const onMouseUp = () => (dragMode = null);

        const onVMouseDown = (e: MouseEvent) => {
            e.preventDefault();
            dragMode = "vertical";
            startY = e.clientY;
            startScrollTop = contentEl.scrollTop;
        };

        const onHMouseDown = (e: MouseEvent) => {
            e.preventDefault();
            dragMode = "horizontal";
            startX = e.clientX;
            startScrollLeft = contentEl.scrollLeft;
        };

        vThumbRef.current?.addEventListener("mousedown", onVMouseDown);
        hThumbRef.current?.addEventListener("mousedown", onHMouseDown);

        contentEl.addEventListener("scroll", handleScroll);
        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);

        updateThumb();

        return () => {
            contentEl.removeEventListener("scroll", handleScroll);
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
        };
    }, []);

    return (
        <div ref={wrapperRef} className="auto-height-wrapper">
            <div
                ref={containerRef}
                className={`scroll-container ${scrollDirection} v-${verticalThickness} h-${horizontalThickness}`}
         style={{
    height: height ? height : undefined,
    width: width || "100%"
}}
            >
                <div ref={contentRef} className="scroll-content">
                    {content}
                </div>

                <div className="scrollbar-track vertical-track">
                    <div className="scrollbar-thumb vertical-thumb" ref={vThumbRef}></div>
                </div>

                <div className="scrollbar-track horizontal-track">
                    <div className="scrollbar-thumb horizontal-thumb" ref={hThumbRef}></div>
                </div>
            </div>
        </div>
    );
}
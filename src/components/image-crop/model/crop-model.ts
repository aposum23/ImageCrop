export class CropModel {
    rectWidth: number = 16;
    rectHeight: number = 16;
    positionOffsetX: number = 8;
    positionOffsetY: number = 8;
    svgWrapper: SVGElement | null = null;
    startSquare: Element | null = null;
    currentPositionSquare: Element | null = null;
    squareY: Element | null = null;
    squareX: Element | null = null;
    lineFromStartX: Element | null = null;
    lineFromStartY: Element | null = null;
    mouseLineX: Element | null = null;
    mouseLineY: Element | null = null;
    start: { x: number, y: number } = {x: 0, y: 0};
    end: { x: number, y: number } = {x: 0, y: 0};

    setSvgWrapper (wrapper: SVGElement) {
        this.svgWrapper = wrapper;
    }

    addSquare (x: number, y: number): Element {
        const svgns = "http://www.w3.org/2000/svg";
        const square: Element = document.createElementNS(svgns, 'rect');

        square.setAttribute('width', `${ this.rectWidth }px`);
        square.setAttribute('height', `${ this.rectHeight }px`);
        square.setAttribute('fill', '#7ff6cb');
        square.setAttribute('x', `${ x - this.positionOffsetX }`);
        square.setAttribute('y', `${ y - this.positionOffsetY }`);

        return square;
    }

    addLine (x: number, y: number): Element {
        const svgns = "http://www.w3.org/2000/svg";
        const line: Element = document.createElementNS(svgns, 'line');

        line.setAttribute('stroke', '#252525');
        line.setAttribute('x1', `${ x }`);
        line.setAttribute('y1', `${ y }`);
        line.setAttribute('x2', `${ x }`);
        line.setAttribute('y2', `${ y }`);

        return line;
    }

    updateLines (mouseX: number, mouseY: number) {
        if (this.lineFromStartX) {
            this.lineFromStartX.setAttribute('x2', `${ mouseX }`);
        }
        if (this.lineFromStartY) {
            this.lineFromStartY.setAttribute('y2', `${ mouseY }`);
        }

        if (this.mouseLineX) {
            this.mouseLineX.setAttribute('x1', `${ mouseX }`);
            this.mouseLineX.setAttribute('x2', `${ mouseX }`);
            this.mouseLineX.setAttribute('y2', `${ mouseY }`);
        }

        if (this.mouseLineY) {
            this.mouseLineY.setAttribute('y1', `${ mouseY }`);
            this.mouseLineY.setAttribute('x2', `${ mouseX }`);
            this.mouseLineY.setAttribute('y2', `${ mouseY }`);
        }
    }

    changeSquaresPosition (mouseX: number, mouseY: number) {
        if (this.currentPositionSquare) {
            this.currentPositionSquare.setAttribute('x', `${ mouseX - this.positionOffsetX }`);
            this.currentPositionSquare.setAttribute('y', `${ mouseY - this.positionOffsetY }`);
        }

        if (this.squareY) {
            this.squareY.setAttribute('y', `${ mouseY - this.positionOffsetY }`);
        }

        if (this.squareX) {
            this.squareX.setAttribute('x', `${ mouseX - this.positionOffsetX }`);
        }
    }

    addCurrentSizesLines(x: number, y: number) {
        if (this.svgWrapper) {
            const line1 = this.addLine(x, y);
            this.lineFromStartX = line1;
            this.svgWrapper.appendChild(line1);

            const line2 = this.addLine(x, y);
            this.lineFromStartY = line2;
            this.svgWrapper.appendChild(line2);

            const line3 = this.addLine(x, y);
            this.mouseLineX = line3;
            this.svgWrapper.appendChild(line3);

            const line4 = this.addLine(x, y);
            this.mouseLineY = line4;
            this.svgWrapper.appendChild(line4);
        }
    }

    addCurrentSizesSquares (x: number, y: number)  {
        if (this.svgWrapper) {
            const mouseSquare = this.addSquare(x, y);
            this.currentPositionSquare = mouseSquare;
            this.svgWrapper.appendChild(mouseSquare);

            const squareY = this.addSquare(x, y);
            this.squareY = squareY;
            this.svgWrapper.appendChild(squareY);

            const squareX = this.addSquare(x, y);
            this.squareX = squareX;
            this.svgWrapper.appendChild(squareX);
        }
    }

    addEndPoint (x: number, y: number) {
        this.end = { x, y };
    }

    addStartPoint (x: number, y: number) {
        if (this.svgWrapper) {
            this.start = { x, y };
            const rect = this.addSquare(x, y);
            this.startSquare = rect;
            this.svgWrapper.appendChild(rect);
        }
    }

    removeRectangles () {
        if (this.startSquare)
            this.startSquare?.remove();
        if (this.currentPositionSquare)
            this.currentPositionSquare.remove();
        if (this.squareX)
            this.squareX.remove();
        if (this.squareY)
            this.squareY.remove();
    }

    removeLines () {
        if (this.lineFromStartY)
            this.lineFromStartY.remove();
        if (this.lineFromStartX)
            this.lineFromStartX.remove();
        if (this.mouseLineY)
            this.mouseLineY.remove();
        if (this.mouseLineX)
            this.mouseLineX.remove();
    }

    clear () {
        this.removeRectangles();
        this.removeLines();
    }
}

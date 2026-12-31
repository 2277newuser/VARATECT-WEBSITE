"use client";

import { useEffect, useRef } from "react";

const paths = [
  {
    "d": "M0 211L10 162L27 122L52 85L85 52L119 29L163 10L217 0L258 1L291 7L320 17L351 33L376 51L398 72L422 103L438 132L450 164L460 220L459 265L451 304L440 334L427 359L388 409L546 409L522 363L511 315L512 267L524 222L546 182L579 146L604 128L625 117L670 103L712 100L754 106L803 126L835 149L863 180L888 227L899 272L899 318L888 363L873 395L853 423L827 447L692 447L669 426L661 415L649 391L643 366L643 335L647 316L659 289L669 275L690 255L715 241L734 235L758 232L776 233L801 239L822 249L841 265L843 264L833 235L822 216L799 190L777 174L758 165L728 157L693 156L674 159L639 172L618 186L602 201L585 224L569 265L566 286L568 320L575 345L584 364L604 390L604 447L331 447L331 384L360 359L378 335L392 308L402 277L406 250L406 223L402 194L394 167L382 141L361 111L338 89L314 73L292 63L262 55L219 53L197 56L169 64L140 78L115 96L96 115L79 138L67 161L54 206L53 252L59 283L74 320L93 348L118 373L154 396L191 409L231 413L231 447L139 447L113 434L81 411L50 379L29 348L14 316L5 286L0 255Z",
    "delay": 0,
    "duration": 2.4,
    "start": { x: 190, y: 447 },
    "end": { x: 843, y: 264 }
  },
  {
    "d": "M699 341L700 365L710 387L725 402L749 412L777 411L798 401L815 382L823 357L820 330L811 313L793 297L771 289L746 290L724 300L708 317Z",
    "delay": 1.6,
    "duration": 0.6,
    "start": null,
    "end": null
  }
] as const;

function findNearestLength(
  element: SVGPathElement,
  target: { x: number; y: number },
) {
  const length = element.getTotalLength();
  let nearestLength = 0;
  let nearestDistance = Infinity;

  for (let distance = 0; distance <= length; distance += 2) {
    const point = element.getPointAtLength(Math.min(distance, length));
    const deltaX = point.x - target.x;
    const deltaY = point.y - target.y;
    const distanceFromTarget = deltaX * deltaX + deltaY * deltaY;

    if (distanceFromTarget < nearestDistance) {
      nearestDistance = distanceFromTarget;
      nearestLength = distance;
    }
  }

  return nearestLength;
}

export default function BrandLogoTrace() {
  const svgRef = useRef<SVGSVGElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const svgElement = svgRef.current;

    if (
      canvasRef.current === null ||
      svgElement === null ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const logoImage = svgElement
      .closest(".brand-loader__mark")
      ?.querySelector("img");
    if (!logoImage) {
      console.error("Could not find the original VARATECT logo image.");
      return;
    }
    const originalLogoImage: HTMLImageElement = logoImage;

    const pathElements = Array.from(svgElement.querySelectorAll("path"));
    const contours = pathElements.map((element, index) => {
      const pathData = element.getAttribute("d");
      const definition = paths[index];
      if (!pathData || !definition) {
        return null;
      }

      return {
        element,
        path: new Path2D(pathData),
        length: element.getTotalLength(),
        startLength: definition.start
          ? findNearestLength(element, definition.start)
          : 0,
        endLength: definition.end
          ? findNearestLength(element, definition.end)
          : element.getTotalLength(),
        delay: definition.delay * 1000,
        duration: definition.duration * 1000,
      };
    });

    if (contours.some((contour) => contour === null)) {
      console.error("A VARATECT logo contour is missing its path data.");
      return;
    }

    let startTime = 0;
    let frameId = 0;
    let cancelled = false;

    function drawFrame(now: number) {
      const canvasElement = canvasRef.current;
      if (canvasElement === null) return;

      const drawingContext = canvasElement.getContext("2d");
      if (drawingContext === null) {
        console.error("Could not start the VARATECT logo fill animation.");
        return;
      }

      const bounds = canvasElement.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(bounds.width * pixelRatio));
      const height = Math.max(1, Math.round(bounds.height * pixelRatio));

      canvasElement.style.width = `${bounds.width}px`;
      canvasElement.style.height = `${bounds.height}px`;
      if (canvasElement.width !== width || canvasElement.height !== height) {
        canvasElement.width = width;
        canvasElement.height = height;
      }

      drawingContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      drawingContext.clearRect(0, 0, bounds.width, bounds.height);
      drawingContext.save();
      drawingContext.scale(bounds.width / 900, bounds.height / 533);
      drawingContext.fillStyle = "#fffaf3";
      drawingContext.strokeStyle = "#fffaf3";
      drawingContext.lineWidth = 96;
      drawingContext.lineCap = "round";
      drawingContext.lineJoin = "round";

      const elapsed = now - startTime;
      if (elapsed >= 2600) {
        drawingContext.restore();
        drawingContext.drawImage(
          originalLogoImage,
          0,
          0,
          bounds.width,
          bounds.height,
        );
        drawingContext.globalCompositeOperation = "source-in";
        drawingContext.fillStyle = "#fffaf3";
        drawingContext.fillRect(0, 0, bounds.width, bounds.height);
        return;
      }

      contours.forEach((contour) => {
        if (!contour) return;

        const progress = Math.max(
          0,
          Math.min(1, (elapsed - contour.delay) / contour.duration),
        );
        if (progress === 0) return;

        const routeLength =
          contour.endLength >= contour.startLength
            ? contour.endLength - contour.startLength
            : contour.length - contour.startLength + contour.endLength;

        if (progress === 1) {
          drawingContext.save();
          drawingContext.clip(contour.path, "evenodd");
          drawingContext.fill(contour.path, "evenodd");
          drawingContext.restore();
          return;
        }

        const segments = Math.max(2, Math.ceil((routeLength * progress) / 4));
        const partialFill = new Path2D();
        const start = contour.element.getPointAtLength(contour.startLength);
        partialFill.moveTo(start.x, start.y);

        for (let segment = 1; segment <= segments; segment += 1) {
          const currentLength =
            (contour.startLength + (routeLength * progress * segment) / segments) %
            contour.length;
          const point = contour.element.getPointAtLength(
            currentLength,
          );
          partialFill.lineTo(point.x, point.y);
        }

        drawingContext.save();
        drawingContext.clip(contour.path, "evenodd");
        drawingContext.stroke(partialFill);
        drawingContext.restore();
      });

      drawingContext.restore();
      drawingContext.save();
      drawingContext.globalCompositeOperation = "destination-in";
      drawingContext.drawImage(
        originalLogoImage,
        0,
        0,
        bounds.width,
        bounds.height,
      );
      drawingContext.restore();

      frameId = window.requestAnimationFrame(drawFrame);
    }

    originalLogoImage
      .decode()
      .then(() => {
        if (cancelled) return;
        startTime = performance.now();
        frameId = window.requestAnimationFrame(drawFrame);
      })
      .catch(() => {
        console.error("Could not load the original VARATECT logo image.");
      });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="brand-loader__trace" aria-hidden="true">
      <svg
        ref={svgRef}
        className="brand-loader__trace-source"
        preserveAspectRatio="none"
        viewBox="0 0 900 533"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        {paths.map((path, index) => (
          <path key={index} d={path.d} />
        ))}
      </svg>
      <canvas
        ref={canvasRef}
        className="brand-loader__trace-canvas"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}

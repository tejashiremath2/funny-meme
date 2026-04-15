import { useRef, useEffect } from "react";
import { MemeTemplate } from "../types/meme";

interface MemeCanvasProps {
  template: MemeTemplate;
  topText: string;
  bottomText: string;
  textColor: string;
  fontSize: number;
}

export function MemeCanvas({
  template,
  topText,
  bottomText,
  textColor,
  fontSize,
}: MemeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = template.imageUrl;

    img.onload = () => {
      // Set canvas dimensions
      canvas.width = template.width;
      canvas.height = template.height;

      // Draw image
      ctx.drawImage(img, 0, 0, template.width, template.height);

      // Configure text style
      ctx.font = `bold ${fontSize}px Impact, Arial Black, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = textColor;
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = fontSize / 12;

      // Draw top text
      if (topText) {
        const topY = fontSize + 20;
        drawTextWithOutline(ctx, topText.toUpperCase(), canvas.width / 2, topY);
      }

      // Draw bottom text
      if (bottomText) {
        const bottomY = canvas.height - 30;
        drawTextWithOutline(ctx, bottomText.toUpperCase(), canvas.width / 2, bottomY);
      }
    };

    img.onerror = () => {
      // Draw placeholder on error
      ctx.fillStyle = "#1e1b4b";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#a78bfa";
      ctx.font = "bold 24px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Image failed to load", canvas.width / 2, canvas.height / 2);
    };
  }, [template, topText, bottomText, textColor, fontSize]);

  return (
    <div className="relative overflow-hidden rounded-xl bg-violet-950 flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="max-w-full h-auto rounded-xl"
        style={{ maxHeight: "500px" }}
      />
    </div>
  );
}

function drawTextWithOutline(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number
) {
  // Draw outline
  ctx.strokeText(text, x, y);
  // Draw fill
  ctx.fillText(text, x, y);
}
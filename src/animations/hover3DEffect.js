import { useState, useCallback } from "react";

export default function useHover3DEffect() {
  const [rotationX, setRotationX] = useState(0);
  const [rotationY, setRotationY] = useState(0);

  const handleMouseMove = useCallback(event => {
    const card = event.currentTarget;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const cardWidth = rect.width;
    const cardHeight = rect.height;

    const centerX = rect.left + cardWidth / 2;
    const centerY = rect.top + cardHeight / 2;

    const mouseX = event.clientX;
    const mouseY = event.clientY;

    const rotateX = ((mouseY - centerY) / (cardHeight / 2)) * -10;
    const rotateY = ((mouseX - centerX) / (cardWidth / 2)) * 10;

    setRotationX(rotateX);
    setRotationY(rotateY);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setRotationX(0);
    setRotationY(0);
  }, []);

  return {
    rotationX,
    rotationY,
    handleMouseMove,
    handleMouseLeave
  };
}

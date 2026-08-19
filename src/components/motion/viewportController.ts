type ViewportSubscriber = () => void;

const subscribers = new Set<ViewportSubscriber>();
let animationFrame = 0;

function updateSubscribers() {
  animationFrame = 0;
  subscribers.forEach((subscriber) => subscriber());
}

function requestUpdate() {
  if (animationFrame === 0) {
    animationFrame = window.requestAnimationFrame(updateSubscribers);
  }
}

export function subscribeToViewport(subscriber: ViewportSubscriber) {
  subscribers.add(subscriber);

  if (subscribers.size === 1) {
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
  }

  subscriber();

  return () => {
    subscribers.delete(subscriber);

    if (subscribers.size === 0) {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);

      if (animationFrame !== 0) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    }
  };
}

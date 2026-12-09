"use client";

import React, { useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { Carousel } from "@/components/ui/carousel";

type AutoplayCarouselProps = React.ComponentProps<typeof Carousel>;

// The plugin is created in a client component because it holds functions,
// which cannot be passed from a server component (page.tsx) to a client one.
export default function AutoplayCarousel(props: AutoplayCarouselProps) {
  const [autoplayPlugin] = useState(() => Autoplay({ delay: 7000 }));

  return <Carousel {...props} plugins={[autoplayPlugin]} />;
}

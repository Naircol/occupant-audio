import React from "react";
import styles from "./page.module.css";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import AutoplayCarousel from "./components/AutoplayCarousel/AutoplayCarousel";

export default function Home() {
  return (
    <main>
      <div className={styles.pageContent}>
        <h4 className={styles.slogan}>Inspire yourself, find your sound</h4>

        <h3 className={styles.category}>Sound Design</h3>

        <AutoplayCarousel className={styles.carousel}>
        <CarouselContent>
          <CarouselItem>
            <div className={styles.carouselItem}>
              <h4>Item 1</h4>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className={styles.carouselItem}>
              <h4>Item 2</h4>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className={styles.carouselItem}>
              <h4>Item 3</h4>
            </div>
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious className={styles.carouselControlPrevious} />
        <CarouselNext className={styles.carouselControlNext} />
      </AutoplayCarousel>
    <h3 className={styles.category}>Audio Tools</h3>
      <AutoplayCarousel className={styles.carousel}>
          <CarouselContent>
            <CarouselItem>
              <div className={styles.carouselItem}>
                <h4>Item 1</h4>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className={styles.carouselItem}>
                <h4>Item 2</h4>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className={styles.carouselItem}>
                <h4>Item 3</h4>
              </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className={styles.carouselControlPrevious} />
          <CarouselNext className={styles.carouselControlNext} />
        </AutoplayCarousel>
      </div>
      
    </main>
  );
}

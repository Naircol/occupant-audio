import React from "react";
import Link from "next/link";
import styles from "./Nav.module.css";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Nav() {
  return (
    <Sheet>
      <SheetTrigger className={styles.trigger}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 256 256"
        >
          <path
            fill="currentColor"
            d="M224 128a8 8 0 0 1-8 8H40a8 8 0 0 1 0-16h176a8 8 0 0 1 8 8M40 72h176a8 8 0 0 0 0-16H40a8 8 0 0 0 0 16m176 112H40a8 8 0 0 0 0 16h176a8 8 0 0 0 0-16"
          />
        </svg>
      </SheetTrigger>
      <SheetContent className={styles.content} showCloseButton={false}>
        <SheetClose className={styles.close}>
          <h3>Navigation</h3>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 256 256"
          >
            <path
              fill="currentColor"
              d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128L50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z"
            />
          </svg>
        </SheetClose>
        <div className={styles.navContainer}>
          <nav>
            <ul>
              <div className={styles.linkContainer}>
                <SheetClose
                  nativeButton={false}
                  render={<Link href="/">Home</Link>}
                />
                <SheetClose
                  nativeButton={false}
                  render={<Link href="/sound-design">Sound Design</Link>}
                />
                <SheetClose
                  nativeButton={false}
                  render={<Link href="/software">Software</Link>}
                />
                <SheetClose
                  nativeButton={false}
                  render={<Link href="/about">About</Link>}
                />
                <SheetClose
                  nativeButton={false}
                  render={<Link href="/contact">Contact</Link>}
                />
              </div>
            </ul>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import styles from "./software.module.css";

const sortByOptions = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Most Popular", value: "mostPopular" },
  { label: "Price (Low to High)", value: "priceLowToHigh" },
  { label: "Price (High to Low)", value: "priceHighToLow" },
  { label: "Size (Small to Large)", value: "size" },
  { label: "Size (Large to Small)", value: "sizeLargeToSmall" }
];

export default function SoundDesign() {
  return (
    <div>
      <div className={styles.heading}>
        <h1>Software</h1>
      </div>

      <div className={styles.pageContent}>
        <Tabs
          className={`${styles.tabs} w-[400px]`}
          defaultValue="Software Type"
        >
          <TabsList className={styles.tabsList}>
            <TabsTrigger className={styles.tabsTrigger} value="plugins">
              Plugins (VST, CLAP)
            </TabsTrigger>
            <TabsTrigger className={styles.tabsTrigger} value="max4live">
              Max4Live
            </TabsTrigger>
            <TabsTrigger className={styles.tabsTrigger} value="other">
              Other
            </TabsTrigger>
          </TabsList>

          <TabsContent value="plugins">
            <Select id="plugins-sort-by" items={sortByOptions}>
              <SelectTrigger className={`${styles.selectTrigger} w-[240px]`}>
                <SelectValue  placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent className={styles.selectContent}>
                <SelectGroup>
                  {sortByOptions.map((item) => (
                    <SelectItem className={styles.selectItem} key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </TabsContent>

          <TabsContent value="max4live">
            <Select id="max4live-sort-by" items={sortByOptions}>
              <SelectTrigger className={`${styles.selectTrigger} w-[240px]`}>
                <SelectValue  placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent className={styles.selectContent}>
                <SelectGroup>
                  {sortByOptions.map((item) => (
                    <SelectItem className={styles.selectItem} key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </TabsContent>

          <TabsContent value="other">
            <Select id="other-sort-by" items={sortByOptions}>
              <SelectTrigger className={`${styles.selectTrigger} w-[240px]`}>
                <SelectValue  placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent className={styles.selectContent}>
                <SelectGroup>
                  {sortByOptions.map((item) => (
                    <SelectItem className={styles.selectItem} key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}

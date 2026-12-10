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
import styles from "./sound-design.module.css";

const samplePackCategories = [
  { label: "All", value: "all" },
  { label: "Drums / Percussion", value: "drumsAndPercussion" },
  { label: "Bass", value: "bass" },
  { label: "Synth", value: "synth" },
  { label: "Foley", value: "foley" },
  { label: "Variety", value: "variety" },
];

const sortByOptions = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Most Popular", value: "mostPopular" },
  { label: "Price (Low to High)", value: "priceLowToHigh" },
  { label: "Price (High to Low)", value: "priceHighToLow" },
  { label: "Size (Small to Large)", value: "size" },
  { label: "Size (Large to Small)", value: "sizeLargeToSmall" }
];

const synthAndSoftwareCategories = [
  { label: "All", value: "all" },
  { label: "Serum 2", value: "serum2" },
  { label: "Vital", value: "vital" },
  { label: "Phase Plant", value: "phasePlant" },
  { label: "Pigments", value: "pigments" },
  { label: "Wavetable (Ableton Live)", value: "wavetableAbletonLive" },
  { label: "Snap Heap", value: "snapHeap" },
  { label: "SpecOps", value: "specOps" },

];

export default function SoundDesign() {
  return (
    <div>
      <div className={styles.heading}>
        <h1>Sound Design</h1>
      </div>

      <div className={styles.pageContent}>
        <Tabs
          className={`${styles.tabs} w-[400px]`}
          defaultValue="sample packs"
        >
          <TabsList className={styles.tabsList}>
            <TabsTrigger className={styles.tabsTrigger} value="sample packs">
              Sample Packs
            </TabsTrigger>
            <TabsTrigger className={styles.tabsTrigger} value="preset banks">
              Preset Banks
            </TabsTrigger>
            <TabsTrigger className={styles.tabsTrigger} value="wavetables">
              Wavetables
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sample packs">
            <Select items={samplePackCategories}>
              <SelectTrigger className={`${styles.selectTrigger} w-[240px]`}>
                <SelectValue  placeholder="Category" />
              </SelectTrigger>
              <SelectContent className={styles.selectContent}>
                <SelectGroup>
                  {samplePackCategories.map((item) => (
                    <SelectItem className={styles.selectItem} key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Select id="sample-packs-sort-by" items={sortByOptions}>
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

          <TabsContent value="preset banks">
            <Select items={synthAndSoftwareCategories}>
              <SelectTrigger className={`${styles.selectTrigger} w-[240px]`}>
                <SelectValue  placeholder="Synth / Software" />
              </SelectTrigger>
              <SelectContent className={styles.selectContent}>
                <SelectGroup>
                  {synthAndSoftwareCategories.map((item) => (
                    <SelectItem className={styles.selectItem} key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Select id="preset-banks-sort-by" items={sortByOptions}>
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

          <TabsContent value="wavetables">
            <Select items={synthAndSoftwareCategories}>
              <SelectTrigger className={`${styles.selectTrigger} w-[240px]`}>
                <SelectValue  placeholder="Synth" />
              </SelectTrigger>
              <SelectContent className={styles.selectContent}>
                <SelectGroup>
                  {synthAndSoftwareCategories
                  .filter(item => item.value !== "snapHeap" && item.value !== "specOps")
                  .map((item) => (
                    <SelectItem className={styles.selectItem} key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Select id="wavetables-sort-by" items={sortByOptions}>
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

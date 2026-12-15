import type { ReactNode } from 'react';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';

export interface TabItem {
  key: string;
  label: string;
  content: ReactNode;
}

export default function Tabs({ items }: { items: TabItem[] }) {
  return (
    <TabGroup>
      <TabList className="flex gap-2 border-b border-gray-200 pb-2 dark:border-gray-800">
        {items.map((item) => (
          <Tab
            key={item.key}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition focus:outline-none data-selected:bg-blue-600 data-selected:text-white dark:text-gray-300"
          >
            {item.label}
          </Tab>
        ))}
      </TabList>
      <TabPanels className="mt-4">
        {items.map((item) => (
          <TabPanel key={item.key}>{item.content}</TabPanel>
        ))}
      </TabPanels>
    </TabGroup>
  );
}

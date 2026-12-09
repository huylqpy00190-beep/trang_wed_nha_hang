import React from 'react';

export interface TabOption<T extends string = string> {
  id: T;
  label: React.ReactNode;
  badge?: React.ReactNode;
}

export interface HeadlessTabsProps<T extends string = string> {
  ariaLabel: string;
  tabs: readonly TabOption<T>[];
  activeTab: T;
  onChange: (nextTab: T) => void;
  listClassName?: string;
  tabClassName?: string;
  activeTabClassName?: string;
}

export function HeadlessTabs<T extends string = string>({
  ariaLabel,
  tabs,
  activeTab,
  onChange,
  listClassName,
  tabClassName = '',
  activeTabClassName = '',
}: HeadlessTabsProps<T>): React.ReactElement {
  return (
    <div role="tablist" aria-label={ariaLabel} className={listClassName}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`${tabClassName} ${isActive ? activeTabClassName : ''}`.trim()}
          >
            <span>{tab.label}</span>
            {tab.badge !== undefined && <span>{tab.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}

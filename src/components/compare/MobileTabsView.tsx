"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ToolColumn } from "./SideBySideDisplay";
import type { Tool } from "@/types";

type Props = {
  toolA: Tool;
  toolB: Tool;
};

export function MobileTabsView({ toolA, toolB }: Props) {
  return (
    <Tabs defaultValue="a">
      <TabsList className="flex w-full">
        <TabsTrigger value="a" className="min-w-0 flex-1 truncate">
          {toolA.name}
        </TabsTrigger>
        <TabsTrigger value="b" className="min-w-0 flex-1 truncate">
          {toolB.name}
        </TabsTrigger>
      </TabsList>
      <TabsContent value="a" className="pt-6">
        <ToolColumn tool={toolA} />
      </TabsContent>
      <TabsContent value="b" className="pt-6">
        <ToolColumn tool={toolB} />
      </TabsContent>
    </Tabs>
  );
}

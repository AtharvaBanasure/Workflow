import type { NodeKind, NodeMetadata } from "./CreateWorkflow";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const SUPPORTED_TRIGGERS =[{
  id: "timer",
  title: "Timer",
  description: "Run this trigger every x seconds/minutes",
},{
  id: "price-trigger",
  title: "Price Trigger",
  description: "Run this trigger when the price go above or below a certain value",
}]

export const TriggerSheet = ({
  onSelect
}:{
  onSelect: (kind: NodeKind, metadata: NodeMetadata) => void
}) => {
  const [metadata, setMetadata] = useState({});
  const [selectedTrigger, setSelectedTrigger] = useState(SUPPORTED_TRIGGERS[0].id);
  return (
    <Sheet open={true}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Select Trigger</SheetTitle>
          <SheetDescription>
            Select the type of trigger that you need
              <Select value={selectedTrigger} onValueChange={(value) => setSelectedTrigger(value)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a fruit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {SUPPORTED_TRIGGERS.map((trigger) => <>
                      <SelectItem key={trigger.id} value={trigger.id}>{trigger.title}</SelectItem>
                      {/* <SelectLabel key={trigger.id}>{trigger.description}</SelectLabel> */}
                    </>)}
                  </SelectGroup>
                </SelectContent>
              </Select>
          </SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <Button onClick={() => {
            onSelect(
              selectedTrigger,
              metadata
            )
          }} type="submit">Create Trigger</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
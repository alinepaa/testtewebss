
"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Input } from "./input"

interface ComboboxProps {
    items: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    style?: React.CSSProperties;
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

export function Combobox({ items, value, onChange, placeholder, className, style, onKeyDown }: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState(value ? items.find(item => item.value === value)?.label || '' : '');
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    // Sync input value if the parent value changes
    setInputValue(value ? items.find(item => item.value === value)?.label || '' : '');
  }, [value, items]);

  const handleSelect = (currentValue: string) => {
    const selectedItem = items.find(item => item.value === currentValue);
    onChange(selectedItem ? selectedItem.value : "");
    setInputValue(selectedItem ? selectedItem.label : "");
    setOpen(false);
    inputRef.current?.blur();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (!open) {
      setOpen(true);
    }
  };

  const handleFocus = () => {
    setOpen(true);
  };
  
  const handleBlur = () => {
    // Delay closing to allow for click events on the list
    setTimeout(() => {
      // If the input value does not correspond to a valid city, reset it
      const isValid = items.some(item => item.label.toLowerCase() === inputValue.toLowerCase());
      if (!isValid) {
        onChange("");
        setInputValue("");
      }
      setOpen(false);
    }, 150);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className={cn("w-full", className)} style={style}>
            <Command
                shouldFilter={false} // We handle filtering via CommandInput
                className="overflow-visible bg-transparent"
            >
                <CommandInput
                    ref={inputRef}
                    value={inputValue}
                    onValueChange={setInputValue}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onKeyDown={onKeyDown}
                    placeholder={placeholder || "Buscar cidade..."}
                    className="text-center text-lg h-12 bg-secondary/80 border-white/20"
                />
            </Command>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
           <CommandList>
            <CommandEmpty>Nenhuma cidade encontrada.</CommandEmpty>
            <CommandGroup>
                {items.filter(item => item.label.toLowerCase().includes(inputValue.toLowerCase())).map((item) => (
                <CommandItem
                    key={item.value}
                    value={item.value}
                    onSelect={handleSelect}
                >
                    <Check
                        className={cn(
                            "mr-2 h-4 w-4",
                            value === item.value ? "opacity-100" : "opacity-0"
                        )}
                    />
                    {item.label}
                </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

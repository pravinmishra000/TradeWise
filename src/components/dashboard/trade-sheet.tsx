"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import type { Dispatch, SetStateAction } from "react";

const formSchema = z.object({
  quantity: z.coerce.number().int().positive("Quantity must be positive."),
  price: z.coerce.number().positive("Price must be positive."),
  triggerPrice: z.coerce.number().optional(),
  productType: z.enum(["Intraday", "Delivery", "Margin"]),
  orderType: z.enum(["Market", "Limit", "GTT"]),
});

interface TradeSheetProps {
  isOpen: boolean;
  onOpenChange: Dispatch<SetStateAction<boolean>>;
  stockSymbol: string;
  initialAction: 'buy' | 'sell';
}

export function TradeSheet({ isOpen, onOpenChange, stockSymbol, initialAction }: TradeSheetProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      quantity: 1,
      price: 1500.00, // Placeholder price
      productType: "Delivery",
      orderType: "Market",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>, action: 'buy' | 'sell') {
    toast({
      title: `Order Placed (${action.toUpperCase()})`,
      description: `Successfully placed order for ${values.quantity} shares of ${stockSymbol}.`,
    });
    onOpenChange(false);
    form.reset();
  }

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-headline">{stockSymbol}</SheetTitle>
          <SheetDescription>
            Place your simulated trade order.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
        <Tabs defaultValue={initialAction} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="buy" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Buy</TabsTrigger>
                <TabsTrigger value="sell" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Sell</TabsTrigger>
            </TabsList>
            <TabsContent value="buy">
                <TradeForm form={form} onSubmit={(values) => onSubmit(values, 'buy')} action="buy" />
            </TabsContent>
             <TabsContent value="sell">
                <TradeForm form={form} onSubmit={(values) => onSubmit(values, 'sell')} action="sell" />
            </TabsContent>
        </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function TradeForm({ form, onSubmit, action }: { form: any, onSubmit: (values: z.infer<typeof formSchema>) => void, action: 'buy' | 'sell' }) {
    const watchOrderType = form.watch("orderType");
    const buttonClass = action === 'buy' ? "bg-blue-600 hover:bg-blue-700" : "bg-red-600 hover:bg-red-700";
    
    return (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
            <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="quantity" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Quantity</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                 <FormField control={form.control} name="price" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Price</FormLabel>
                        <FormControl><Input type="number" step="0.01" {...field} disabled={watchOrderType === 'Market'} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>

            <FormField control={form.control} name="productType" render={({ field }) => (
                <FormItem>
                    <FormLabel>Product Type</FormLabel>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 pt-2">
                        {["Intraday", "Delivery", "Margin"].map(type => (
                            <FormItem key={type} className="flex items-center space-x-2">
                                <FormControl><RadioGroupItem value={type} /></FormControl>
                                <FormLabel className="font-normal">{type}</FormLabel>
                            </FormItem>
                        ))}
                    </RadioGroup>
                </FormItem>
            )} />

             <FormField control={form.control} name="orderType" render={({ field }) => (
                <FormItem>
                    <FormLabel>Order Type</FormLabel>
                     <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 pt-2">
                        {["Market", "Limit", "GTT"].map(type => (
                            <FormItem key={type} className="flex items-center space-x-2">
                                <FormControl><RadioGroupItem value={type} /></FormControl>
                                <FormLabel className="font-normal">{type}</FormLabel>
                            </FormItem>
                        ))}
                    </RadioGroup>
                </FormItem>
            )} />

             {watchOrderType === "GTT" && (
                <FormField control={form.control} name="triggerPrice" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Trigger Price</FormLabel>
                        <FormControl><Input type="number" step="0.01" placeholder="Set trigger price" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
            )}

            <SheetFooter>
                <SheetClose asChild>
                    <Button type="button" variant="outline">Cancel</Button>
                </SheetClose>
                <Button type="submit" className={buttonClass}>{action === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}</Button>
            </SheetFooter>
        </form>
    </Form>
    );
}

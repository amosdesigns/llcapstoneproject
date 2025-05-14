"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  date: z.string().min(1, {
    message: "Please select a date.",
  }),
  time: z.string().min(1, {
    message: "Please select a time.",
  }),
  numberOfGuests: z
    .string()
    .min(1, {
      message: "Please select the number of guests.",
    })
    .max(6, {
      message: "Please select a number of guests between 1 and 6.",
    }),
  occasion: z
    .string()
    .max(25, { message: "Occasion must be 25 characters or less." })
    .optional(),
});
export default function BookingForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      date: "",
      time: "",
      numberOfGuests: "1",
      occasion: "dinner",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log( values );
    alert("Booking confirmed!");
    // Reset the form after submission
    form.reset();
  }
  return (
    <div className="bg-white p-8 max-w-3xl mx-auto opacity-90">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col bg-white m-8 mx-auto opacity-100 rounded-2xl p-4 shadow-lg text-black gap-4"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date:</FormLabel>
                <FormControl>
                  <Input type="date" placeholder="date" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Time:</FormLabel>
                <FormControl>
                  <Input type="time" placeholder="time" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="NumberOfGuests"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Number Of Guests</FormLabel>
                <FormControl>
                  <Input type="number" max="6" {...field} />
                </FormControl>
                <FormDescription className="text-royal-green text-sm">
                  Please call us for parties larger than 6. (516) 555-1234
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="occasion"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Occasion:</FormLabel>
                <FormControl>
                  <Input placeholder="Occasion" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Book Now</Button>
        </form>
      </Form>
    </div>
  );
}

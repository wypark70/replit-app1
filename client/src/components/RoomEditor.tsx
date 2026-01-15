import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertRoomSchema } from "@shared/schema";
import { type RoomResponse } from "@shared/routes";
import { useUpdateRoom } from "@/hooks/use-rooms";
import { Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Schema that coerces numbers correctly for the form
const formSchema = insertRoomSchema.extend({
  deceasedAge: z.coerce.number().optional(),
  roomNumber: z.coerce.number(),
});

type FormValues = z.infer<typeof formSchema>;

interface RoomEditorProps {
  room: RoomResponse;
  onSuccess: () => void;
}

export function RoomEditor({ room, onSuccess }: RoomEditorProps) {
  const { mutate, isPending } = useUpdateRoom();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      roomNumber: room.roomNumber,
      status: room.status || "empty",
      deceasedName: room.deceasedName || "",
      deceasedAge: room.deceasedAge || undefined,
      deceasedGender: room.deceasedGender || "",
      religion: room.religion || "",
      deceasedPhotoUrl: room.deceasedPhotoUrl || "",
      chiefMourner: room.chiefMourner || "",
      mourners: room.mourners || "",
      enterTime: room.enterTime || "",
      valedictionTime: room.valedictionTime || "",
      burialPlace: room.burialPlace || "",
    },
  });

  function onSubmit(values: FormValues) {
    mutate(
      { id: room.id, ...values },
      {
        onSuccess: () => {
          onSuccess();
        },
      }
    );
  }

  const handleClear = () => {
    form.reset({
      roomNumber: room.roomNumber,
      status: "empty",
      deceasedName: "",
      deceasedAge: undefined,
      deceasedGender: "",
      religion: "",
      deceasedPhotoUrl: "",
      chiefMourner: "",
      mourners: "",
      enterTime: "",
      valedictionTime: "",
      burialPlace: "",
    });
  };

  const status = form.watch("status");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Room Status</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="empty">Empty</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-end justify-end">
            <Button 
              type="button" 
              variant="destructive" 
              onClick={handleClear}
              className="w-full bg-red-900/20 hover:bg-red-900/40 text-red-200 border border-red-900/50"
            >
              Clear Room Data
            </Button>
          </div>
        </div>

        {status === "active" && (
          <div className="space-y-4 border-t border-white/10 pt-4 animate-in slide-in-from-top-2 fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="deceasedName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deceased Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Full Name" {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-2">
                <FormField
                  control={form.control}
                  name="deceasedAge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Age" {...field} value={field.value || ""} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="deceasedGender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || ""}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="religion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Religion</FormLabel>
                    <FormControl>
                      <Input placeholder="Christian, Buddhist, etc." {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="deceasedPhotoUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Photo URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="enterTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enter Time</FormLabel>
                    <FormControl>
                      <Input placeholder="MM-DD HH:mm" {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="valedictionTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Valediction Time</FormLabel>
                    <FormControl>
                      <Input placeholder="MM-DD HH:mm" {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="burialPlace"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Burial Place</FormLabel>
                    <FormControl>
                      <Input placeholder="Cemetery / Location" {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="chiefMourner"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Chief Mourner</FormLabel>
                  <FormControl>
                    <Input placeholder="Name of chief mourner" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="mourners"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Other Mourners</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="List names separated by commas" 
                      className="resize-none h-20" 
                      {...field} 
                      value={field.value || ""} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        )}

        <div className="flex justify-end pt-4 border-t border-white/10">
          <Button 
            type="submit" 
            disabled={isPending}
            className="bg-primary text-primary-foreground hover:bg-primary/90 min-w-[120px]"
          >
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : "Save Changes"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

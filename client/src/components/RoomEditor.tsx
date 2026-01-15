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
                <FormLabel>호실 상태</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="상태 선택" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="empty">비어있음</SelectItem>
                    <SelectItem value="active">사용 중</SelectItem>
                    <SelectItem value="completed">발인 완료</SelectItem>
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
              데이터 초기화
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
                    <FormLabel>고인 성함</FormLabel>
                    <FormControl>
                      <Input placeholder="故 홍길동" {...field} value={field.value || ""} />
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
                      <FormLabel>연세</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="80" {...field} value={field.value || ""} />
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
                      <FormLabel>성별</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || ""}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="성별" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="남">남</SelectItem>
                          <SelectItem value="여">여</SelectItem>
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
                    <FormLabel>종교</FormLabel>
                    <FormControl>
                      <Input placeholder="기독교, 불교, 천주교 등" {...field} value={field.value || ""} />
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
                    <FormLabel>영정 사진 URL</FormLabel>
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
                    <FormLabel>입실 일시</FormLabel>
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
                    <FormLabel>발인 일시</FormLabel>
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
                    <FormLabel>장지</FormLabel>
                    <FormControl>
                      <Input placeholder="추모공원 / 장소" {...field} value={field.value || ""} />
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
                  <FormLabel>상주 성함</FormLabel>
                  <FormControl>
                    <Input placeholder="대표 상주 성함" {...field} value={field.value || ""} />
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
                  <FormLabel>가족 명단</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="이름들을 쉼표로 구분하여 입력하세요" 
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
            ) : "저장하기"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

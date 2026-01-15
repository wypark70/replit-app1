import { useRooms } from "@/hooks/use-rooms";
import { RoomCard } from "@/components/RoomCard";
import { Clock } from "@/components/Clock";
import { Loader2, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Dashboard() {
  const { data: rooms, isLoading, error } = useRooms();

  // Sort rooms by roomNumber to ensure they appear 1-12 correctly
  const sortedRooms = rooms?.slice().sort((a, b) => a.roomNumber - b.roomNumber);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden">
      {/* Header */}
      <header className="px-6 py-5 md:px-8 border-b border-border bg-card/50 backdrop-blur-sm z-10 shadow-md">
        <div className="max-w-[1920px] mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-4xl font-serif text-primary tracking-wide drop-shadow-sm">
              장례식장 종합 현황판
            </h1>
            <p className="text-sm md:text-base text-muted-foreground tracking-widest uppercase">
              Funeral Home Dashboard
            </p>
          </div>
          <Clock />
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-[1920px] mx-auto h-full flex flex-col">
          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-muted-foreground">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
              <p className="text-lg tracking-widest uppercase">데이터를 불러오는 중...</p>
            </div>
          ) : error ? (
            <div className="flex-1 flex items-center justify-center p-4">
              <Alert variant="destructive" className="max-w-md bg-destructive/10 border-destructive/20 text-destructive-foreground">
                <AlertCircle className="h-5 w-5" />
                <AlertTitle className="text-lg font-serif mb-2">시스템 오류</AlertTitle>
                <AlertDescription>
                  데이터를 불러오지 못했습니다. 연결 상태를 확인하거나 지원팀에 문의하세요.
                </AlertDescription>
              </Alert>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 auto-rows-fr h-full">
              {sortedRooms?.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}
              
              {(!sortedRooms || sortedRooms.length === 0) && (
                <div className="col-span-full flex items-center justify-center text-muted-foreground h-64 border border-dashed border-white/10 rounded-xl">
                  시스템에 설정된 호실이 없습니다.
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 border-t border-white/5 bg-black/20 text-center">
        <p className="font-serif italic text-muted-foreground/60 text-sm md:text-base">
          "삼가 고인의 명복을 빕니다."
        </p>
      </footer>
    </div>
  );
}

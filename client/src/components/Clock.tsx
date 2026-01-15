import { useState, useEffect } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";

export function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-end text-right">
      <div className="text-4xl md:text-5xl font-mono tracking-widest text-primary font-bold tabular-nums drop-shadow-md">
        {format(time, "HH:mm:ss")}
      </div>
      <div className="text-sm md:text-base text-muted-foreground uppercase tracking-widest mt-1">
        {format(time, "yyyy년 MM월 dd일 (eeee)", { locale: ko })}
      </div>
    </div>
  );
}
